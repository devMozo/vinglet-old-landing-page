const getLinkFromAppVinglet = (path: string) => `https://app.vinglet.com${path}`;

export const isProduction = (): boolean => Boolean(
        process && process.env.NODE_ENV === "production"
    );

export default getLinkFromAppVinglet;