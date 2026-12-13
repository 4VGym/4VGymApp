export class MonitorModel {
  id?: number;
  name: string;
  email: string;
  phone: string;
  photo: string;

  constructor(name: string, email: string, phone: string, photo: string, id?: number) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.phone = phone;
    this.photo = photo;
  }
}
