import { NextApiRequest, NextApiResponse } from "next";
import { prisma } from "../../../prisma/prisma";
import * as yup from "yup";

const validProductFilters = [
  "PK_Produkt_ID",
  "Bezeichnung",
  "Preis",
  "Beschreibung",
  "IstPrivat",
  "FK_Produktart_ID",
];

export type Product = {
  PK_Produkt_ID: number;
  Bezeichnung: string;
  Preis: number;
  Beschreibung: string;
  IstPrivat: boolean;
  FK_Produktart_ID: number;
};

const schema = yup.object().shape({
  PK_Produkt_ID: yup.number().nullable().min(1),
  Bezeichnung: yup.string().nullable(),
  Preis: yup.number().nullable().min(0),
  Beschreibung: yup.string().nullable(),
  IstPrivat: yup.boolean().nullable(),
  FK_Produktart_ID: yup.number().nullable().min(1),
});

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<any>
) {
  if (req.method !== "POST") {
    return res.status(405).send({ errorCode: "PostRequestsOnly" });
  }

  if (Object.keys(req.body).length == 0) {
    let getAllProducts = await prisma.produkt.findMany({
      include: {
        produktart: true,
      },
    });

    if (!getAllProducts) {
      return res
        .status(500)
        .send({ errorCode: "ProblemFetchingProducts", errors: getAllProducts });
    }

    return res.status(200).send(getAllProducts);
  }

  const body = req.body as Product;
  if (!(await schema.isValid(body))) {
    schema.validate(body, { abortEarly: false }).catch((err) => {
      return res
        .status(400)
        .send({ errorCode: "InvalidProductParameters", errors: err.errors });
    });
  }

  const invalidFilters = Object.keys(req.body).filter(
    (key) => !validProductFilters.includes(key)
  );
  if (invalidFilters.length > 0) {
    return res.status(400).send({
      errorCode: "InvalidProductParameters",
      errors: `Invalid parameter(s): ${invalidFilters.join(", ")}`,
    });
  }

  const productDetails = req.body as Product;
  if (productDetails.PK_Produkt_ID) {
    productDetails.PK_Produkt_ID = Number(productDetails.PK_Produkt_ID);
  }

  if (productDetails.Preis) {
    productDetails.Preis = Number(productDetails.Preis);
  }

  if (productDetails.FK_Produktart_ID) {
    productDetails.FK_Produktart_ID = Number(productDetails.FK_Produktart_ID);
  }

  let getProducts = await prisma.produkt.findMany({
    where: {
      PK_Produkt_ID: productDetails.PK_Produkt_ID || undefined,
      Bezeichnung: {
        contains: productDetails.Bezeichnung || undefined,
      },
      Preis: productDetails.Preis || undefined,
      Beschreibung: {
        contains: productDetails.Beschreibung || undefined,
      },
      FK_Produktart_ID: productDetails.FK_Produktart_ID || undefined,
      IstPrivat: productDetails.IstPrivat ?? undefined,
    },
    include: {
      produktart: true,
    },
  });

  if (!getProducts) {
    return res
      .status(500)
      .send({ errorCode: "ProblemFetchingProducts", errors: getProducts });
  }

  return res.status(200).send(getProducts);
}
