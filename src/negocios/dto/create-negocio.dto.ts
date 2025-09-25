import { IsAlphanumeric, IsEmail, IsInt, IsNotEmpty } from "class-validator";

export class CreateNegocioDto {
    @IsNotEmpty({
        message:'Id de propietario es obligatorio'
    })
    @IsInt({message:'El Id de propietario debe de ser un entero'})
    owner_id: number;

    @IsNotEmpty({})
    @IsAlphanumeric()
    name: string;

    @IsNotEmpty({})
    @IsEmail()
    email: string;

    @IsNotEmpty({})
    @IsInt()
    phone: number;
}
