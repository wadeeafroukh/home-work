import { useState } from "react";
import "./App.css";
import { houses as initialHouse } from "./data/dataHouse";
import type { IHouse, IChandelier } from "./interface/mangerControl";
import { circleLights, turnOffLights,  } from "./services/controlService";

function App() {
  const [houses] = useState<IHouse[]>(initialHouse);

  return (
    <div className="p-6 space-y-8 container mx-auto">
      {houses.map((house) => (
        <div
          key={house.id}
          className="border rounded-xl shadow-md p-6 bg-white"
        >
          <h2 className="text-2xl font-bold mb-2">
            🏠 House #{house.address.houseNumber}
          </h2>

          <p className="text-gray-600 mb-4">
            {house.address.street}, {house.address.city}{" "}
            {house.address.state && `, ${house.address.state}`}{" "}
            {house.address.zipCode}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {house.rooms.map((room) => {
              const chandeliers = room.gadgets.filter(
                (g) => g.type === "chandelier"
              ) as IChandelier[];

              return (
                <div
                  key={room.id}
                  className="border rounded-lg p-4 bg-gray-50 shadow-sm"
                >
                  <h3 className="text-xl font-semibold capitalize mb-3">
                    {room.name}
                  </h3>

                  {chandeliers.length === 0 && (
                    <p className="text-gray-500 text-sm">No chandeliers</p>
                  )}

                  {chandeliers.length > 0 && (
                    <div>
                      <h4 className="font-semibold text-yellow-600 mb-2">
                        Chandeliers
                      </h4>

                      {chandeliers.map((ch) => (
                        <div
                          key={ch.id}
                          className="p-3 bg-white rounded-md shadow-sm border"
                        >
                          <p className="font-medium">
                            Light Degree: {ch.lightDegree}%
                          </p>

                          <p className="text-sm text-gray-600">
                            Company: {ch.compamy}
                          </p>

                          <p
                            className={`text-sm font-semibold ${
                              ch.isOn ? "text-green-600" : "text-red-600"
                            }`}
                          >
                            {ch.isOn ? (
                              <i className="fa-solid fa-lightbulb text-warning"></i>
                            ) : (
                              <i className="fa-solid fa-lightbulb text-dark"></i>
                            )}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="d-flex p-2 gap-3 justify-content-center align-content-center">
            <button
              onClick={() => turnOffLights(houses)}
              className="btn btn-primary"
            >
              <i className="fa-solid fa-play"></i>
            </button>

            <button
              onClick={() => circleLights(house)}
              className="btn btn-danger"
            >
              <i className="fa-solid fa-power-off"></i>
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default App;