import React from "react";
import { H2, H3 } from "../ui/Typography";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Airplay } from "lucide-react";

const Features = () => {
  return (
    <section className="flex flex-col mt-20 w-full justify-between items-center">
      <div>
        <H2>Features</H2>
      </div>
      <div className="flex flex-row w-full gap-10 mt-10 items-stretch">
        <Card className="flex w-full text-center">
          <CardHeader className="flex flex-col items-center justify-center space-y-3">
            <Airplay className="w-12 h-12 text-blue-500" /> {/* bigger icon */}
            <CardTitle>
              <H3>Card 1</H3>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Rerum,
              deserunt accusantium harum voluptatibus animi provident inventore
              saepe impedit exercitationem.
            </p>
          </CardContent>
        </Card>

        <Card className="flex w-full text-center">
          <CardHeader className="flex flex-col items-center justify-center space-y-3">
            <Airplay className="w-12 h-12 text-blue-500" />
            <CardTitle>
              <H3>Card 2</H3>
            </CardTitle>
          </CardHeader>
          <CardContent>
            ctetur adipisicing elit. Illum, mollitia corrupti! Aliquam facere
            <p>
              Lorem ipsum dolor sit amet conse doloremque voluptas sint esse
              magnam nam, itaque tempore.
            </p>
          </CardContent>
        </Card>

        <Card className="flex w-full text-center">
          <CardHeader className="flex flex-col items-center justify-center space-y-3">
            <Airplay className="w-12 h-12 text-blue-500" />
            <CardTitle>
              <H3>Card 3</H3>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. A quae
              libero quo doloribus nisi dolores aperiam, eveniet corrupti
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default Features;
