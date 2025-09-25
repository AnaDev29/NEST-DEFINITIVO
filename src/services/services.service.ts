import { HttpException, Injectable } from '@nestjs/common';
import { CreateServiceDto } from './dto/create-service.dto';
import { UpdateServiceDto } from './dto/update-service.dto';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class ServicesService {

  constructor(
    private prisma: PrismaService
  ){}

  async create(servicesDto: CreateServiceDto) {
    //validacion Logica (de negocio)
    //¿el servicio ya existe?
    //si ya existe devolver
    let existe = await this.prisma.services.findFirst({where:{name: servicesDto.name}})
    if(existe){
      //error: servivio ya existe
      throw new HttpException({
        "exito": false,
        "mensaje": "El servicio ya existe"
      }, 404)
    }
    else {
      //no existe la marca
      //se puede creae
      return await this.prisma.services.create({data:{ name: servicesDto.name}})
    }
  }

  findAll() {
   return this.prisma.services.findMany({
    orderBy:{ name: 'desc' }
   })
  }

  findOne(id: number) {
    return this.prisma.services.findFirst({
      where:{id: id}
    })
  }

  async update(id: number, body: any) {
    return await this.prisma.services.update({
      where:{ id: id},
      data: body

    })
  }

  async remove(id: number) {
    await this.prisma.services.delete({
      where: { id: id}
    })
    return{
      "success": true,
      "menssge": "Eliminado correctamente",
      "id": id
    }

  }
}
