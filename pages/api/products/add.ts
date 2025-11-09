import { NextApiRequest, NextApiResponse } from "next";
import { prisma } from "../../../prisma/prisma";
import * as yup from "yup";

type Product = {
  Bezeichnung: string;
  Preis: number;
  Beschreibung: string;
  IstPrivat: boolean;
  FK_Produktart_ID: number;
};

var schema = yup.object().shape({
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

  if(!(await productTypeExists(productDetails.FK_Produktart_ID))) {
    return res.status(400).send({ errorCode: "ProductTypeDoesNotExist" })
  }

  try {
    const newProduct = await prisma.produkt.create({
      data: {
        Bezeichnung: productDetails.Bezeichnung,
        Preis: productDetails.Preis,
        Beschreibung: productDetails.Beschreibung,
        IstPrivat: productDetails.IstPrivat,
        FK_Produktart_ID: productDetails.FK_Produktart_ID  
      }
    })

    if(!newProduct) {
      return res.status(500).send({ errorCode: "InsertFailed" })
    }

    return res.status(200).send({ newProduct })
  } catch(error) {
    return res.status(500).send({ errorCode: "InsertFailed", errors: error })
  }
}

async function productTypeExists(id: number) {
  const result = await prisma.produktart.findFirst({
    where: { PK_Produktart_ID: id },
  });
  return !!result;
}
