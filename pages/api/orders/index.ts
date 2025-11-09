import { NextApiRequest, NextApiResponse } from "next";
import { prisma } from "../../../prisma/prisma";
import * as yup from "yup";
import { bestellung_Status } from "@prisma/client";

const validOrderFilters = [
  "PK_Bestellung_ID",
  "FK_Warenkorb_ID",
  "Status",
  "Bestelldatum",
  "Lieferadresse",
  "Lieferdatum",
  "Gesamtpreis",
  "ZahlungsID",
  "FK_Konto_ID",
];

export type Order = {
  PK_Bestellung_ID: number;
  FK_Warenkorb_ID: number;
  Status: bestellung_Status;
  Bestelldatum: Date;
  Lieferadresse: string;
  Lieferdatum: Date;
  Gesamtpreis: number;
  ZahlungsID: string;
  FK_Konto_ID: number;
};

const schema = yup.object().shape({
  PK_Bestellung_ID: yup.number().nullable().min(1),
  FK_Warenkorb_ID: yup.number().nullable().min(1),
  Status: yup.string().nullable(),
  Bestelldatum: yup.date().nullable(),
  Lieferadresse: yup.string().nullable().max(255),
  Lieferdatum: yup.date().nullable(),
  Gesamtpreis: yup.number().nullable().min(0),
  ZahlungsID: yup.string().nullable(),
  FK_Konto_ID: yup.number().nullable().min(1),
});

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<any>
) {
  if (req.method !== "POST") {
    return res.status(405).send({ errorCode: "PostRequestsOnly" });
  }

  if (Object.keys(req.body).length == 0) {
    let getAllOrders = await prisma.bestellung.findMany({
      include: {
        warenkorb: {
          include: {
            konto: true,
          },
        },
      },
    });

    if (!getAllOrders) {
      return res
        .status(500)
        .send({ errorCode: "ProblemFetchingProducts", errors: getAllOrders });
    }

    return res.status(200).send(getAllOrders);
  }

  const body = req.body as Order;
  if (!(await schema.isValid(body))) {
    schema.validate(body, { abortEarly: false }).catch((err) => {
      return res
        .status(400)
        .send({ errorCode: "InvalidProductParameters", errors: err.errors });
    });
  }

  const invalidFilters = Object.keys(req.body).filter(
    (key) => !validOrderFilters.includes(key)
  );
  if (invalidFilters.length > 0) {
    return res.status(400).send({
      errorCode: "InvalidOrderParameters",
      errors: `Invalid parameter(s): ${invalidFilters.join(", ")}`,
    });
  }

  const orderDetails = req.body as Order;
  if (orderDetails.PK_Bestellung_ID) {
    orderDetails.PK_Bestellung_ID = Number(orderDetails.PK_Bestellung_ID);
  }

  if (orderDetails.FK_Warenkorb_ID) {
    orderDetails.FK_Warenkorb_ID = Number(orderDetails.FK_Warenkorb_ID);
  }

  if (orderDetails.Gesamtpreis) {
    orderDetails.Gesamtpreis = Number(orderDetails.Gesamtpreis);
  }

  if (orderDetails.FK_Konto_ID) {
    orderDetails.FK_Konto_ID = Number(orderDetails.FK_Konto_ID);
  }

  if (orderDetails.Status) {
    if (!Object.values(bestellung_Status).includes(orderDetails.Status)) {
      res.status(400).send({ errorCode: "OrderStatusDoesNotExist" });
    }
  }

  let getOrders = await prisma.bestellung.findMany({
    where: {
      PK_Bestellung_ID: orderDetails.PK_Bestellung_ID || undefined,
      FK_Warenkorb_ID: orderDetails.FK_Warenkorb_ID || undefined,
      Status: orderDetails.Status || undefined,
      Bestelldatum: orderDetails.Bestelldatum || undefined,
      Lieferadresse: {
        contains: orderDetails.Lieferadresse || undefined,
      },
      Lieferdatum: orderDetails.Lieferdatum || undefined,
      Gesamtpreis: orderDetails.Gesamtpreis || undefined,
      ZahlungsID: {
        contains: orderDetails.ZahlungsID || undefined,
      },
      warenkorb: {
        FK_Konto_ID: orderDetails.FK_Konto_ID || undefined,
      },
    },
    include: {
      warenkorb: {
        include: {
          konto: true,
        },
      },
    },
  });

  if (!getOrders) {
    return res
      .status(500)
      .send({ errorCode: "ProblemFetchingProducts", errors: getOrders });
  }

  return res.status(200).send(getOrders);
}
