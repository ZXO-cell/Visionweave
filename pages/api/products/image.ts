import { NextApiRequest, NextApiResponse } from "next";
import * as Minio from 'minio';

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse<any>
  ) {
    if (req.method != "GET") return res.status(405)

    try {
        const minioClient = new Minio.Client({
            endPoint: '45.131.109.136',
            port: 9000,
            useSSL: false,
            accessKey: 'root',
            secretKey: 'R&45XQeXpGBaqxX&',
          })

          minioClient.presignedGetObject("visionweave", `${req.query["id"] as string}.png`, 24 * 60 * 60, function (err, presignedUrl) {
            if (err) return res.json(err)
            res.redirect(presignedUrl)
          })
    }
    catch (err)
    {
        console.log(err)
        res.status(500).json(err)
    }


  }