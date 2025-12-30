import * as fs from "fs";

const input = fs.readFileSync(0, "utf8").trim();
const [D, F] = input.split(/\s+/).map(Number);

let day = F;
while (day <= D) {
  day += 7;
}

const answer = day - D;
console.log(answer);
