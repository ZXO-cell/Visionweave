import { NextApiRequest, NextApiResponse } from "next";
import { prisma } from "../../../prisma/prisma";
import * as yup from "yup";
import { bestellung_Status } from "@prisma/client";
import moment from "moment-timezone";

type Order = {
  FK_Warenkorb_ID: number;
  Status?: bestellung_Status;
  Bestelldatum?: Date;
  Lieferadresse: string;
  Lieferdatum?: Date;
  ZahlungsID?: string;
};

var schema = yup.object().shape({
  FK_Warenkorb_ID: yup.number().required().min(1),
  Status: yup.string().nullable(),
  Bestelldatum: yup.date().nullable(),
  Lieferadresse: yup.string().required().max(255),
  Lieferdatum: yup.date().nullable(),
  ZahlungsID: yup.string().nullable(),
});

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<any>
) {
  if (req.method !== "POST") {
    return res.status(405).send({ errorCode: "PostRequestsOnly" });
  }

  const body = req.body as Order;

  if (!(await schema.isValid(body))) {
    await schema.validate(body, { abortEarly: false }).catch((err) => {
      return res.status(400).send({ errorCode: "ValidationFailed", errors: err });
    });
  }

  const orderDetails = req.body as Order;

  if (!(await shoppingCartExists(orderDetails.FK_Warenkorb_ID))) {
    return res.status(400).send({ errorCode: "ShoppingCartDoesNotExist" });
  }

   const getWarenkorb = await prisma.warenkorb.findFirst({
    where: {
      PK_Warenkorb_ID: orderDetails.FK_Warenkorb_ID
    }
   })

   if(!getWarenkorb) {
    return res.status(500).send({ errorCode: "FetchingShoppingCartError", errors: getWarenkorb });
   }

   const KontoID = getWarenkorb.FK_Konto_ID
   const PayedFor = getWarenkorb.PayedFor

   if(PayedFor) {
    return res.status(400).send({ errorCode: "ShoppingCartAlreadyPayedFor" })
   }

  if (!(await accountExists(KontoID))) {
    res.status(400).send({ errorCode: "AccountDoesNotExist" });
  }

  if (orderDetails.Status) {
    if (!Object.values(bestellung_Status).includes(orderDetails.Status)) {
      return res.status(400).send({ errorCode: "OrderStatusDoesntExist" });
    }
  }

  const cartTotalPrice = await calcPrice(orderDetails.FK_Warenkorb_ID);

  if(cartTotalPrice < 0) {
    return res.status(500).send({ errorCode: "ShoppingCartSumError" })
  }

  try {
    const newOrder = await prisma.$transaction(async (prismaClient) => {
      const createdOrder = await prismaClient.bestellung.create({
        data: {
          FK_Warenkorb_ID: orderDetails.FK_Warenkorb_ID,
          Status: orderDetails.Status ?? "Payment_completed",
          Bestelldatum: moment(orderDetails.Bestelldatum).toISOString() ?? moment().toISOString(),
          Lieferadresse: orderDetails.Lieferadresse,
          Lieferdatum: moment(orderDetails.Lieferdatum).toISOString() ?? moment().toISOString(),
          Gesamtpreis: cartTotalPrice,
          ZahlungsID: orderDetails.ZahlungsID ?? crypto.randomUUID(),
        },
      });
    
      const updatedWarenkorb = await prismaClient.warenkorb.update({
        where: {
          PK_Warenkorb_ID: orderDetails.FK_Warenkorb_ID,
        },
        data: {
          PayedFor: true,
        },
      });
    
      return createdOrder;
    });

    if (!newOrder) {
      return res.status(500).send({ errorCode: "InsertFailed" });
    }

    return res.status(200).send({ newOrder });
  } catch (error) {
    return res.status(500).send({ errorCode: "InsertFailed", errors: error });
  }
}

async function accountExists(id: number) {
  const result = await prisma.konto.findFirst({
    where: { PK_Konto_ID: id },
  });
  return !!result;
}

async function shoppingCartExists(id: number) {
  const result = await prisma.warenkorb.findFirst({
    where: { PK_Warenkorb_ID: id },
  });
  return !!result;
}

async function calcPrice(FK_Warenkorb_ID: number) {
  try {
    const productsInCart = await prisma.warenkorb_produkte.findMany({
      where: { FK_Warenkorb_ID },
      include: { produkt: true },
    });

    var error = false
    const totalPrice = productsInCart.reduce((total, cartProduct) => {
      const productPrice: number = cartProduct.produkt.Preis.toNumber();
      if(cartProduct.Anzahl_Produkt == null)
        error = true
      const productQuantity: number = cartProduct.Anzahl_Produkt ?? 1;
      return total + productPrice * productQuantity;
    }, 0);

    if(error) {
      return -1;
    }
    return totalPrice;
  } catch (error) {
    console.error("Error calculating cart price:", error);
    throw error;
  }
}
