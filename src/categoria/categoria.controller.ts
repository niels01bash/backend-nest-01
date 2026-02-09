import { Controller, Get, Query } from '@nestjs/common';
import { CategoriaService } from './categoria.service';


@Controller({})
export class CategoriaController {

    constructor(private categoriaservice:CategoriaService){

    }

    @Get("/categoria")
    funlistar(@Query() Query){
        console.log(Query);
        return this.categoriaservice.listar();
    }
}
