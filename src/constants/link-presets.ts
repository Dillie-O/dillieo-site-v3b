import { LinkPreset, type NavBarLink } from "@/types/config";

export const LinkPresets: { [key in LinkPreset]: NavBarLink } = {
	[LinkPreset.Home]: {
		name: "Home",
		url: "/",
	},
	[LinkPreset.About]: {
		name: "About",
		url: "/about/",
	},
	[LinkPreset.Archive]: {
		name: "Archive",
		url: "/archive/",
	},
	[LinkPreset.Series]: {
		name: "Series",
		url: "/series/",
	},
	[LinkPreset.CV]: {
		name: "CV",
		url: "/cv",
	},
	[LinkPreset.Discoveries]: {
		name: "Discoveries",
		url: "/discoveries/",
	},
	[LinkPreset.Projects]: {
		name: "Projects",
		url: "/projects/",
	},
	[LinkPreset.Contact]: {
		name: "Contact",
		url: "/contact/",
	},
};
