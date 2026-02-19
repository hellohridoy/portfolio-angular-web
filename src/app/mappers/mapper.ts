export interface MapperConfig<Api, Domain> {
    fromApi: (api: Api) => Domain;
    toApi: (domain: Domain) => Api;
}

export class Mapper<Api, Domain> {
    constructor(private config: MapperConfig<Api, Domain>) {}

    fromApi(api: Api): Domain {
        return this.config.fromApi(api);
    }

    toApi(domain: Domain): Api {
        return this.config.toApi(domain);
    }

    fromApiList(apiList: Api[]): Domain[] {
        return apiList.map(a => this.fromApi(a));
    }

    toApiList(domainList: Domain[]): Api[] {
        return domainList.map(d => this.toApi(d));
    }
}
