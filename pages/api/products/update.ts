import { NextApiRequest, NextApiResponse } from "next";
import { prisma } from "../../../prisma/prisma";
import * as yup from "yup";

type Product = {
  PK_Produkt_ID: number;
  Bezeichnung: string;
  Preis: number;
  Beschreibung: string;
  IstPrivat: boolean;
  FK_Produktart_ID: number;
};

var schema = yup.object().shape({
  PK_Produkt_ID: yup.number().required().min(1),
  Bezeichnung: yup.string().required(),
  Preis: yup.number().required().min(0),
  Beschreibung: yup.string().required(),
  IstPrivat: yup.boolean().required(),
  FK_Produktart_ID: yup.number().required().min(1),
});

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<any>
) {
  if (req.method !== "POST") {
    return res.status(405).send({ errorCode: "PostRequestsOnly" });
  }

  const body = req.body as Product;

  if (!(await schema.isValid(body))) {
    await schema.validate(body, { abortEarly: false }).catch((err) => {
      return res.status(400).send({ errorCode:"ValidationFailed", errors: err });
    });
  }

  const productDetails = req.body as Product;

  if(!(await productExists(productDetails.PK_Produkt_ID))) {
    return res.status(400).send({ errorCode: "ProductDoesNotExist" })
  }

  if(!(await productTypeExists(productDetails.FK_Produktart_ID))) {
    return res.status(400).send({ errorCode: "ProductTypeDoesNotExist" })
  }

  try {
    const updateProduct = await prisma.produkt.update({
      where: {
        PK_Produkt_ID: productDetails.PK_Produkt_ID
      },
      data: {
        Bezeichnung: productDetails.Bezeichnung,
        Preis: productDetails.Preis,
        Beschreibung: productDetails.Beschreibung,
        FK_Produktart_ID: productDetails.FK_Produktart_ID            
      }
    })

    if(!updateProduct) {
      return res.status(500).send({ errorCode: "UpdateFailed" })
    }

    return res.status(200).send({ updateProduct })
  } catch(error) {
    return res.status(500).send({ errorCode: "UpdateFailed", errors: error })
  }
}

async function productExists(id: number) {
  const result = await prisma.produkt.findFirst({
    where: { PK_Produkt_ID: id },
  });
  return !!result;
}


async function productTypeExists(id: number) {
  const result = await prisma.produktart.findFirst({
    where: { PK_Produktart_ID: id },
  });
  return !!result;
}
