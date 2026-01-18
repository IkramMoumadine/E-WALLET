import { Injectable } from '@nestjs/common';
import { promises as fs } from 'fs';
import * as path from 'path';

@Injectable()
export class AuthService {

  //private readonly filePath=path.join(__dirname, '..', 'db', 'data.json');
  private readonly filePath=path.join(process.cwd(),'src/db', 'data.json');

  async login(user:any){
    const {email,password}=user;
    const foundUser =await this.checkuser(email,password);
    if(foundUser){
      return {succes:true,message:"login succesfuly",user:this.getuser_withoutpassword(foundUser)};
    }
    else{
      return {succes:false,message:"login failed"};
    }
  }

  private async checkuser(email:string,password:string){
    const data = await fs.readFile(this.filePath, 'utf-8');
    return JSON.parse(data).users.find(u =>( u.email === email && u.password===password));
  }

  private getuser_withoutpassword(user:any){
      return {
        id: user.id, 
        email: user.email, 
        nom:user.nom,
        solde: user.solde, 
        cartes: user.cartes, 
        transactions: user.transactions
      };
    }
}