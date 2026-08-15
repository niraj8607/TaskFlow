import type { ApexOptions } from "apexcharts";
import Chart from "react-apexcharts";

type Props = {
    tasks: {
        high: number;
        medium: number;
        low: number;
    }
}

const PriorityChart = ({ tasks }: Props) => {
    if (!tasks) return null;

    const series = [tasks.high, tasks.medium, tasks.low];
    const totalTasks = tasks.high + tasks.medium + tasks.low;

    const options: ApexOptions = {
        chart: {
            type: "donut",
            fontFamily: 'Inter, sans-serif',
        },
        labels: ["High", "Medium", "Low"],
        // High (Rose), Medium (Amber), Low (Emerald)
        colors: ["#f43f5e", "#f59e0b", "#10b981"], 
        stroke: {
            show: false,
        },
        dataLabels: {
            enabled: false
        },
        legend: {
            position: "bottom",
            fontFamily: 'Inter, sans-serif',
            fontSize: '14px',
            labels: {
                colors: "#94a3b8" // slate-400
            },
            markers: {
                size: 12,
                offsetX: -4
            },
            itemMargin: {
                horizontal: 10,
                vertical: 5
            }
        },
        fill: {
            type: 'gradient',
            gradient: {
                shade: 'dark',
                type: "vertical",
                shadeIntensity: 0.3,
                opacityFrom: 1,
                opacityTo: 0.8,
                stops: [0, 100]
            }
        },
        plotOptions: {
            pie: {
                donut: {
                    size: "75%",
                    labels: {
                        show: true,
                        name: {
                            show: true,
                            fontSize: '14px',
                            color: '#94a3b8',
                            offsetY: -10
                        },
                        value: {
                            show: true,
                            fontSize: '24px',
                            fontWeight: 'bold',
                            color: '#f8fafc',
                            offsetY: 5,
                            formatter: (val) => val.toString()
                        },
                        total: {
                            show: true,
                            label: 'Priority',
                            color: '#94a3b8',
                            fontSize: '14px',
                            formatter: () => totalTasks.toString()
                        }
                    }
                }
            }
        },
        tooltip: {
            theme: "dark",
            y: {
                formatter: (val) => `${val} Tasks`
            }
        },
        responsive: [{
            breakpoint: 480,
            options: {
                chart: { width: 200 },
                legend: { position: 'bottom' }
            }
        }]
    };

    return (
        <div className="bg-slate-900/40 border border-white/5 p-6 rounded-3xl backdrop-blur-md shadow-xl transition-all hover:border-white/10">
            <div className="flex items-center justify-between mb-4">
                <div>
                    <h2 className="text-slate-50 text-xl font-bold tracking-tight">Task Priority</h2>
                    <p className="text-slate-400 text-sm">Criticality distribution</p>
                </div>
            </div>
            
            <div className="flex justify-center items-center min-h-75">
                <Chart options={options} series={series} type="donut" width="100%" />
            </div>
        </div>
    );
};

export default PriorityChart;