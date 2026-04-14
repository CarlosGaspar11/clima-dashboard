import { NextResponse } from "next/server";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const tipo = searchParams.get("tipo");
  const lat = searchParams.get("lat");
  const lon = searchParams.get("lon");

  if (tipo) {
    const res = await fetch(`https://apitempo.inmet.gov.br/estacoes/${tipo}`);
    const data = await res.json();
    return NextResponse.json(data);
  }

  if (lat && lon) {
    const res = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&hourly=temperature_2m,relativehumidity_2m,windspeed_10m&past_days=1&forecast_days=1`,
    );
    const data = await res.json();

    const agora = new Date().getHours();

    const horas = data.hourly.time.slice(agora, agora + 24).map((hora, i) => ({
      HR_MEDICAO: hora.split("T")[1],
      TEM_INS: data.hourly.temperature_2m[agora + i],
      UMD_INS: data.hourly.relativehumidity_2m[agora + i],
      VEN_VEL: data.hourly.windspeed_10m[agora + i],
    }));

    return NextResponse.json(horas);
  }

  return NextResponse.json({ erro: "Parâmetros inválidos" }, { status: 400 });
}
