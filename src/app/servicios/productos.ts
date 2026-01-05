import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { lastValueFrom,map } from 'rxjs';
import { PokemonDetails } from '../Interfaces/pokemones';

@Injectable({
  providedIn: 'root',
})
export class Productos {
  constructor(private http: HttpClient) {}
  
  getAllPokemons(){
    return lastValueFrom( //transforma un observable en una promesa
      this.http.get('https://pokeapi.co/api/v2/pokemon?limit=100000&offset=0').pipe(map((response:any)=> response.results))
    ) //pipe es para transformar el observable, y map es la transformacion en si
  }
  getPokemonById(pokemonId:string){
    return lastValueFrom(this.http.get(`https://pokeapi.co/api/v2/pokemon/${pokemonId}`))
    
  }
  createPokemon(pokemonData:any){
    return lastValueFrom(
      this.http.post('https://pokeapi.co/api/v2/pokemon?limit=100000&offset=0', pokemonData)
    )
  }
  updatePokemon(pokemonId:string, pokemonData:any){
    return lastValueFrom(
      this.http.put(`https://pokeapi.co/api/v2/pokemon/${pokemonId}`, pokemonData)
    )
  }
  deletePokemon(pokemonId:string){
    return lastValueFrom(
      this.http.delete(`https://pokeapi.co/api/v2/pokemon/${pokemonId}`)
    )
  }
}
