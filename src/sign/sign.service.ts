import { Injectable } from '@nestjs/common';
import { promises as fs } from 'fs';
import * as path from 'path';

@Injectable()
export class SignService {
  private readonly filePath = path.join(process.cwd(), 'src/db', 'data.json');

  async sign(user: any) {
    const { email,name, password } = user;
    const foundUser = await this.checkuserbyemail(email);
    if (foundUser) {
      return {
        success: false,
        message: "email déjà utilisé"
      };
    }

    try {
      
      const data = await fs.readFile(this.filePath, 'utf-8');
      const parsed = JSON.parse(data);
      let newUser =await this.createuser(email,name, password,parsed.users.length + 1);

      parsed.users.push(newUser);
      await fs.writeFile(this.filePath, JSON.stringify(parsed, null, 2));
      return {
        success: true,
        message: "inscription réussie",
        user:await this.getuser_withoutpassword(newUser)
      };
    } catch (error) {
      return {
        success: false,
        message: "erreur lors de l'inscription"
      };
    }
  }

  async checkuserbyemail(email: string) {
    const data = await fs.readFile(this.filePath, 'utf-8');
    const parsed = JSON.parse(data);
    const users = parsed.users;
    return users.find((u) => u.email === email);
  }

  async createuser(email: string,name:string, password: string, id: number) {
    return {
      id: id,
      email: email,
      nom: name,
      password: password,
      solde: 0,
      cartes: [],
      transactions: []
    };
  }

  async getuser_withoutpassword(user: any) {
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