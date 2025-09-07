import { NextApiRequest, NextApiResponse } from "next";

// For Load Balancer
const Healthcheck = (req: NextApiRequest, res: NextApiResponse) => {
    res.status(200).json({"status": "ok"})
}

export default Healthcheck;