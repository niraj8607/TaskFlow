import type { ApexOptions } from "apexcharts";
import Chart from "react-apexcharts";

type Props = {
    tasks: {
        completed: number;
        inProgress: number;
        pending: number;
    }
}

const TaskStatusChart = ({ tasks }: Props) => {
    if (!tasks) return null;
    const statusColors = ["#10b981", "#6366f1", "#f59e0b"];

    const series = [
        {
            name: "Tasks",
            data: [tasks.completed, tasks.inProgress, tasks.pending]
        }
    ];

    const options: ApexOptions = {
        chart: {
            type: "bar",
            toolbar: { show: false },
            fontFamily: 'Inter, sans-serif',
            sparkline: { enabled: false },
        },

        plotOptions: {
            bar: {
                borderRadius: 8,
                columnWidth: '45%',
                distributed: true,
                dataLabels: {
                    position: 'top',
                },
            }
        },
        // Adding a subtle glow/gradient effect
        fill: {
            type: 'gradient',
            gradient: {
                shade: 'dark',
                type: "vertical",
                shadeIntensity: 0.5,
                gradientToColors: undefined,
                inverseColors: true,
                opacityFrom: 0.9,
                opacityTo: 0.7,
                stops: [0, 100]
            }
        },
        xaxis: {
            categories: ["Completed", "In-Progress", "Pending"],
            labels: {
                style: {
                    colors: "#94a3b8", // slate-400
                    fontSize: '12px',
                    fontWeight: 500
                }
            },
            axisBorder: { show: false },
            axisTicks: { show: false }
        },
        yaxis: {
            labels: {
                style: {
                    colors: "#64748b", // slate-500
                }
            }
        },
        colors: statusColors,
        dataLabels: {
            enabled: true,
            offsetY: -20,
            style: {
                fontSize: '12px',
                colors: ["#f8fafc"]
            }
        },
        grid: {
            borderColor: "#1e293b", // slate-800
            strokeDashArray: 4,
            yaxis: {
                lines: { show: true }
            }
        },
        tooltip: {
            theme: "dark",
            y: {
                formatter: (val) => `${val} Tasks`
            }
        },
        legend: {
            show: false 
        }
    };

    return (
        <div className="bg-slate-900/40 border border-white/5 p-6 rounded-3xl backdrop-blur-md shadow-xl transition-all hover:border-white/10">
            <div className="flex items-center mb-6">
                <div>
                    <h2 className="text-slate-50 text-xl font-bold tracking-tight">Task Status</h2>
                    <p className="text-slate-400 text-sm">Overview of current workload</p>
                </div>
            </div>

            <div className="min-h-75">
                <Chart options={options} series={series} type="bar" height={300} />
            </div>
        </div>
    );
};

export default TaskStatusChart;