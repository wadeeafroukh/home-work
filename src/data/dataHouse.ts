import type {
  IAirConditioner,
  IChandelier,
  IHouse,
} from "../interface/mangerControl";

export const houses: IHouse[] = [
  {
    id: "house-1",
    address: {
      houseNumber: 12,
      street: "Maple Street",
      city: "Springfield",
      state: "IL",
      zipCode: 62704,
    },
    resdincyDate: "2022-05-10",
    rooms: [
      {
        id: "room-1",
        name: "living room",
        gadgets: [
          {
            id: "tv-1",
            roomId: "room-1",
            isOn: true,
            compamy: "Samsung",
            type: "tv",
          },
          {
            id: "ac-1",
            roomId: "room-1",
            isOn: false,
            compamy: "LG",
            type: "air conditioner",
            temperature: 22,
            createDate: "2023-01-15",
          } as IAirConditioner,
        ],
      },
      {
        id: "room-2",
        name: "kitchen",
        gadgets: [
          {
            id: "ch-1",
            roomId: "room-2",
            isOn: true,
            compamy: "Philips",
            type: "chandelier",
            lightDegree: 80,
            createDate: "2023-03-01",
            
          } as IChandelier,
        ],
      },
      {
        id: "room-3",
        name: "bedroom",
        gadgets: [
          {
            id: "heater-1",
            roomId: "room-3",
            isOn: false,
            compamy: "Panasonic",
            type: "heater",
          },
        ],
      },
    ],
  },
];
