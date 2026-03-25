import type {
  IChandelier,
  IHouse,
  IGadget,
  IRoom,
  IAirConditioner,
} from "../interface/mangerControl";

const house: IHouse = {
  id: "house1",
  address: {
    houseNumber: 123,
    street: "Main St",
    city: "Anytown",
    zipCode: 12345,
  },
  resdincyDate: new Date(),
  rooms: [
    {
      id: "livingroom1",
      name: "living room",
      gadgets: [
        {
          id: "chandelier1",
          roomId: "livingroom1",
          isOn: false,
          compamy: "BrightLight",
          type: "chandelier",
          lightDegree: 75,
          createDate: new Date(),
        } as IChandelier,
      ],
    },
    {
      id: "bathroom1",
      name: "kitchen",
      gadgets: [
        {
          id: "ac1",
          roomId: "bathroom1",
          isOn: false,
        } as IAirConditioner,
        {
          id: "chandelier1",
          roomId: "livingroom1",
          isOn: false,
          compamy: "BrightLight",
          type: "chandelier",
          lightDegree: 75,
          createDate: new Date(),
        } as IChandelier,
      ],
    },
  ],
};

//circleLights(house);

export function circleLights(house: IHouse) {
  // assume that houst always have rooms
  for (let i = 0; i < house.rooms.length; i++) {
    const room: IRoom = house.rooms[i];
    console.log(`Visiting ${room.name}`);
    const gadget: IGadget | undefined = room.gadgets.find(
      (g) => g.type === "chandelier",
    );
    if (gadget) {
      //guard  (if gadged defined --> !=undefined)
      setTimeout(() => {
        gadget.isOn = !gadget.isOn;
        console.log(`The light of room ${i} toggled`);
        console.log(`Current state is: ${gadget.isOn ? "ON" : "OFF"}`);
      }, 1000);
      continue;
      //sleep for 1s
      //turn it on
      //continue
    }
  }
}

export function turnLightsOffAt1(houses: IHouse[]) {
  const now = new Date();
  const hour = now.getHours();
  if (hour === 1) {
    houses.forEach((house) => {
      house.rooms.forEach((room) => {
        room.gadgets.forEach((gadget) => {
          if (gadget.type === "chandelier") {
            gadget.isOn = false;
          }
        });
      });
    });
  }
}

export function turnOffLights(houses: IHouse[]) {
  houses.forEach((house) => {
    house.rooms.forEach((room) => {
      room.gadgets.forEach((gadget) => {
        if (gadget.type === "chandelier") {
          return (gadget.isOn = false);
        }
      });
    });
  });
}
