import { Injectable } from "@nestjs/common";

@Injectable()
export class CategoriaService {
    listar(){
        return ["ropa", "electronico", "juguetes"];
    }  

}
