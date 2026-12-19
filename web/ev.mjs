import * as S from "@stellar/stellar-sdk";
const srv = new S.rpc.Server("https://soroban-testnet.stellar.org");
const CID = "CDVMCCOVZKMLEC47FPNYRACQXEQ47X4ZPX4DPDXXW2G7RVAOYV5LR44E";
const SAC = "CA3H7CUKIDNTTI57E56CURWJ5PARMRPR55ZYOTMULQGEHJLUAAKGW6QI";
const latest = await srv.getLatestLedger();
for (const [name, id] of [["contrato", CID], ["token", SAC]]) {
  const r = await srv.getEvents({ startLedger: latest.sequence - 3000, filters: [{ type: "contract", contractIds: [id] }], limit: 50 });
  console.log(name, "eventos", r.events.length);
  for (const e of r.events.slice(0, 3)) {
    console.log("  topic", JSON.stringify(e.topic.map(t => t.value && t.value())));
    console.log("  value", JSON.stringify(S.scValToNative(e.value)).slice(0, 200));
  }
}
