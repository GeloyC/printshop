
export type BasicInformationType = {
    name: string,
    description: string,
}

export type ConfigurationType = 
    '' 
    | "select" 
    | "checkbox" 
    | "radio";

export type ConfigurationOptions = { 
    id: string, 
    option: string, 
    price: string 
}


export type Configuration = {
    id: string,
    label: string,
    type: ConfigurationType | string,   
    options: ConfigurationOptions[]
}

export type fileRequirement = {
    extension: string
}

export type ServiceType = {
    id: string,
    name: string,
    description: string,
    file_requirements: fileRequirement[],
}

export type SelectedServiceType = {
    id: string,
    thumbnail_url: string,
    name: string,
    description: string,
    base_price: number,
    file_requirements: fileRequirement[],
    configuration: string, // backend returns a json so the type is string -> should be parsed when displaying the data
    is_active: boolean,
    created_at: string,
    updated_at: string
}


export type ServiceItemType = {
    id: string,
    name: string,
    base_price?: number,
    description: string,
    file_requirements: fileRequirement[], 
    thumbnail_url: string,
    slug: string,
    created_at?: string
}

export type ServiceItemAdmin = {
    id: string,
    name: string,
    is_active: boolean,
    base_price?: number,
    slug: string,
    created_at?: string
}

