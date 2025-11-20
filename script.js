const btn = document.getElementById("btn-convertir");
const resultado = document.getElementById("resultado");
let myChart = null;  

btn.addEventListener("click", async () => {
    const monto = document.getElementById("monto").value;
    const moneda = document.getElementById("moneda").value;

    if (!monto || !moneda) {
        resultado.innerHTML = "⚠️ Debes ingresar un monto y elegir una moneda.";
        return;
    }

    try {
       
        const res = await fetch("https://mindicador.cl/api");
        const data = await res.json();

        const valorMoneda = data[moneda].valor;

   
        const conversion = (monto / valorMoneda).toFixed(2);

        resultado.innerHTML = `
            💱 Resultado: <br>
            ${monto} CLP = <strong>${conversion} ${moneda.toUpperCase()}</strong>
        `;

        
        const resHistorial = await fetch(`https://mindicador.cl/api/${moneda}`);
        const dataHist = await resHistorial.json();

        
        const ultimos10 = dataHist.serie.slice(0, 10).reverse();

        const labels = ultimos10.map(d => d.fecha.split("T")[0]);
        const valores = ultimos10.map(d => d.valor);


        const ctx = document.getElementById("myChart");

        if (myChart) {
            myChart.destroy();
        }

        myChart = new Chart(ctx, {
            type: "line",
            data: {
                labels: labels,
                datasets: [{
                    label: `Últimos 10 días de ${moneda}`,
                    data: valores,
                    borderWidth: 2
                }]
            }
        });

    } catch (error) {
        resultado.innerHTML = `❌ Error con la API: ${error.message}`;
    }

});
