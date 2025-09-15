const logoApiUrl = import.meta.env.VITE_LOGO_API_URL;

export class LogoApi {
    getUrlToName(source){
        return `${logoApiUrl}/${new URL(source).hostname}`;
    }
}