 export interface IControlPanel {
  id: string;
  gadgets: IGadget[];
}
 export interface IHouse {
  id: string;
  address: {
    houseNumber: number;
    street: string;
    city: string;
    state?: string;
    zipCode: number;
  };
  resdincyDate: Date | string;
  rooms: IRoom[];
}
 export interface IRoom {
  id: string;
  name: "living room" | "bedroom" | "kitchen" | "bathroom" | "dining room";
  gadgets: IGadget[];
} 
export interface IGadget {
  id: string;
  roomId: string;
  isOn: boolean;
  compamy: string;
  type?: "air conditioner" | "chandelier" | "tv" | "heater";
}

 export interface IAirConditioner extends IGadget {
  temperature: number;
  createDate: Date | string;
}
 export interface IChandelier extends IGadget {
  lightDegree: number;
  createDate: Date | string;
  image: string | "https://img.freepik.com/free-photo/luxury-crystal-chandelier_1203-3539.jpg"
}

const ac : IAirConditioner = {
  id: "ac1",
  roomId: "livingroom1",
  isOn: false,
  temperature: 22,
  createDate: new Date(),
  compamy: "CoolAir"
}

ac.isOn = true;