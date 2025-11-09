import { NextApiRequest, NextApiResponse } from "next";
import { prisma } from "../../../prisma/prisma";
import * as yup from "yup";

type Product = {
  PK_Produkt_ID: number
};

var schema = yup.object().shape({
    PK_Produkt_ID: yup.number().required().min(1)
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

  try {
    const deleteProduct = await prisma.produkt.delete({
      where: {
        PK_Produkt_ID: productDetails.PK_Produkt_ID,
      }
    })

    if(!deleteProduct) {
      return res.status(500).send({ errorCode: "DeleteFailed" })
    }

    res.status(200).send({ deleteProduct })
  } catch(error) {
    return res.status(500).send({ errorCode: "DeleteFailed", errors: error })
  }
}

async function productExists(id: number) {
  const result = await prisma.produkt.findFirst({
    where: { PK_Produkt_ID: id },
  });
  return !!result;
}
