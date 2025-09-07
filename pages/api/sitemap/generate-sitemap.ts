import { SitemapStream, streamToPromise } from "sitemap";
import { NextApiRequest, NextApiResponse } from "next";

// Method for generating the Sitemap.xml
const generateSitemap = async (req: NextApiRequest, res: NextApiResponse) => {
	try {
		const sitemapStream = new SitemapStream({
			hostname: `https://${req.headers.host}`,
		});

		// List of routes for the Sitemap
		const routesForSitemap: string[] = [
			"/",
			"/cookies-policy",
			"/privacy-policy",
			//"/terms-and-conditions",
			"/legal-warning",
			"/es",
			"/ca",
			"/en",
			"/pt",
		];

		routesForSitemap.forEach(post => {
			sitemapStream.write({
				url: post,
				changefreq: "daily",
				priority: 0.9,
			});
		});

		// End sitemap stream
		sitemapStream.end();

		// XML sitemap string
		const sitemapOutput = (await streamToPromise(sitemapStream)).toString();

		// Change headers
		res.writeHead(200, {
			"Content-Type": "application/xml",
		});

		// Display output to user
		res.end(sitemapOutput);
	} catch (e) {
		res.send(JSON.stringify(e));
	}
};

export default generateSitemap;