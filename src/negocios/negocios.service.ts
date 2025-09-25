import { HttpException, Injectable } from '@nestjs/common';
import { CreateNegocioDto } from './dto/create-negocio.dto';
import { UpdateNegocioDto } from './dto/update-negocio.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { connect } from 'http2';
 

@Injectable()
export class NegociosService {
  constructor(private prisma: PrismaService){}


  async create(NegocioDto: CreateNegocioDto) {
    //validacion logica/ de negocio
    //aquella que se realiza con una o varias consultas en base de datos:
    //Derminar la existencia o no, de datos

    //1. Validar que el Propietario(owners) exista
    let existePropietario = await this.prisma.owners.findFirst({ where:{id: NegocioDto.owner_id} })
    if(!existePropietario){
      throw new HttpException({ 
        status: 404,
        error: 'El Propietario no existe'
      }, 404

      )
    }
    //2. Validar que el negocio no exista
    let existeNegocio = await this.prisma.businesses.findFirst({
      where:{name: NegocioDto.name}
    })
    if(existeNegocio){
      throw new HttpException({
        status:400,
        error: 'El negocio ya existe'
      },400)
    }

    //3. Validar que el email no esté repetido
    let existeEmail = await this.prisma.businesses.findFirst({
      where: { email: NegocioDto.email }
    });
    if (existeEmail) {
      throw new HttpException({
        status: 400,
        error: 'El email ya está registrado en otro negocio'
      }, 400);
    }


    let nuevoNegocio =  await this.prisma.businesses.create({ 



      data: {
        owner_id: NegocioDto.owner_id,
        name: NegocioDto.name,
        email: NegocioDto.email,
        phone: NegocioDto.phone
      }
    });

    return {
      success : "ok",
      data:  {
        id: nuevoNegocio.id,
        name: nuevoNegocio.name,
        email: nuevoNegocio.email
      }
    }


  }

  findAll() {
    return `This action returns all negocios`;
  }

  findOne(id: number) {
    return `This action returns a #${id} negocio`;
  }

  update(id: number, updateNegocioDto: UpdateNegocioDto) {
    return `This action updates a #${id} negocio`;
  }

  remove(id: number) {
    return `This action removes a #${id} negocio`;
  }
}
