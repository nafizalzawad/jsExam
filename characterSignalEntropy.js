const str = "a7XZtGeo9Bc";
let caps = 0;

for (let i = 0; i < str.length; i++) {
  if (!(str[i] >= "a" && str[i] <= "z")) {
    caps++;
  }
}

if (caps > 0) {
  console.log(`Detected ${caps} high-voltage anomalies in signal stream.`);
} else {
  console.log("Stream stable: no dominant flux events recorded.");
}
