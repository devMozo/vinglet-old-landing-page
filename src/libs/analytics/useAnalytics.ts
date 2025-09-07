import {useRouter} from "next/router";

import {isProduction} from "../../utils/app-vinglet";

export const useAnalytics = () => {
	const { locale } = useRouter();
	const [shortLocale] = locale ? locale.split("-") : ["en"];

	const getMixPanelInstance = async () => {
		const MixPanel = await import("mixpanel-browser");

		MixPanel.init(String(process.env.NEXT_PUBLIC_TRACKING_MIX_PANEL));

		return MixPanel;
	};

	const trackActionWithData = async (action: string, data: any) => {
		try {
			const MixPanel = await getMixPanelInstance();

			const dataToTrack = {
				...data,
				_LANGUAGE: shortLocale,
			};

			if (!isProduction()) {
				return;
			}

			MixPanel.track(action, dataToTrack);
		} catch {}
	};

	const pageView = async (path: string, data: any = {}) => {
		await trackActionWithData(path, data);
	};

	const event = async (action: string, data: any = {}) => {
		await trackActionWithData(action, data);
	};

	return {
		pageView,
		event,
	};
};
