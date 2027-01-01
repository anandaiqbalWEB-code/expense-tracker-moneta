
import {
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid,
    LabelList,
} from "recharts"

export default function ExpenseOverview({ transactions }) {

    const months = Array.from({ length: 6 }, (_, i) => {
        const date = new Date()

        date.setDate(1)
        date.setMonth(date.getMonth() - (5 - i))

        return {
            month: date.toLocaleDateString("id-ID", {
                month: "short",
            }),
            monthIndex: date.getMonth(),
            year: date.getFullYear(),
            expense: 0,
        }
    })

    transactions.map((transaction) => {
        if (transaction.type !== "Expense") return

        const date = new Date(transaction.date + "T00:00:00")

        const monthData = months.find(
            (item) =>
                item.monthIndex === date.getMonth() &&
                item.year === date.getFullYear()
        )

        if (monthData) {
            monthData.expense += Number(transaction.amount)
        }

    })

    return (

        <div className="flex flex-col h-60 px-3 py-3 rounded-lg bg-white">

            <div className="flex items-center justify-between">

                <div>

                    <h2 className="text-lg ">Expense overview</h2>

                    <p className="mt-2 text-xs text-gray-500">Pengeluaran selama 6 bulan terakhir</p>

                </div>

                <span className="px-2 py-1 text-xs text-gray-600 rounded-lg bg-gray-200">Last 6 months</span>

            </div>


            <div className=" flex-1 min-h-0 mt-5">
                <ResponsiveContainer width="100%" height="100%">

                    <BarChart data={months} >

                        <CartesianGrid
                            strokeDasharray="3 3"
                            vertical={false}
                        />

                        <XAxis
                            dataKey="month"
                            tickLine={false}
                            axisLine={false}
                            tick={{ fontSize: 11, fill: "gray" }}
                        />

                        <YAxis
                            tickLine={false}
                            axisLine={false}
                            tick={{ fontSize: 11 }}
                            tickFormatter={(value) => `${value / 1000000}jt`}
                        />

                        <Bar
                            dataKey="expense"
                            fill="rgb(89,139,107)"
                            minPointSize={4}
                            barSize={33}
                            radius={[5, 5, 0, 0]}
                        >
                            <LabelList
                                position="top"
                                fontSize={12}
                                formatter={(value) => `${value / 1000}rb`}
                            />
                        </Bar>

                    </BarChart>

                </ResponsiveContainer>
            </div>


        </div>
    )
}