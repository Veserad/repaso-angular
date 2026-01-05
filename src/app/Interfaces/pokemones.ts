export interface Pokemon {
    name:string;
    url:string;
    thumbnail?:string;
    id?:string
}
export interface PokemonSolo{
    species:{
        name:string;
        url:string;
    }
}
export interface PokemonDetails {
    id:string;
    name:string;
    height:number;
    weight:number;
    types:Array<{type:{name:string}}>;
    sprites:{
        front_default:string;
        other?:{
            'official-artwork'?:{
                front_default:string
            }
        }
    }   
}