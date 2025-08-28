import { Injectable } from '@nestjs/common';
import { CreateServiceDto } from './dto/create-service.dto';
import { UpdateServiceDto } from './dto/update-service.dto';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class ServicesService {

  constructor(
    private prisma: PrismaService
  ){}

  create(body: any) {
    return this.prisma.services.create({data:body})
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
