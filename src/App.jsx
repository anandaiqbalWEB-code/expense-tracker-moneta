
import {
  LayoutDashboard,
  ArrowLeftRight,
  Tags,
  ChartNoAxesCombined,
  Plus,
  Wallet,
  TrendingUp,
  TrendingDown,
  X,
  Search,
  Ellipsis,
  ChevronLeft,
  ChevronRight,
  Copyright,
} from "lucide-react"

import { useState, useRef, useEffect } from "react"

import ExpenseOverview from "./components/ExpenseOverview.jsx"

const initialTransactions = [
  { id: 1, title: "Gaji bulanan", category: "Gaji", type: "Income", date: "2026-12-24", amount: "7500000" },
  { id: 2, title: "Belanja kebutuhan", category: "Belanja", type: "Expense", date: "2026-12-24", amount: "450000" },
  { id: 3, title: "Makan siang", category: "Makanan", type: "Expense", date: "2026-12-24", amount: "75000" },
  { id: 4, title: "Transportasi", category: "Transportasi", type: "Expense", date: "2026-12-24", amount: "150000" },
]

export default function App() {
  const [transactions, setTransactions] = useState(initialTransactions)

  const [searchTransaction, setSearchTransaction] = useState("")

  const [debouncedSearch, setDebouncedSearch] = useState("")

  const [typeSearch, setTypeSearch] = useState("")

  const [newTransaction, setNewTransaction] = useState(false)

  const [titleTransaction, setTitleTransaction] = useState("")

  const [amountTransaction, setAmountTransaction] = useState("")

  const [typeTransaction, setTypeTransaction] = useState("Expense")

  const [categoryTransaction, setCategoriTransaction] = useState("Makanan")

  const [dateTransaction, setDateTransaction] = useState(new Date().toISOString().split("T")[0])

  const navRef = useRef(null)

  useEffect(() => {

    const timer = setTimeout(() => {
      setDebouncedSearch(searchTransaction)
    }, 300)

    return () => clearTimeout(timer)

  }, [searchTransaction])

  const geserNav = (nilai) => {
    navRef.current.scrollBy({
      left: nilai * 150,
      behavior: "smooth",
    })
  }

  const filterTransactions = transactions.filter((transaction) => {

    const searchFilter = transaction.title.toLowerCase().includes(debouncedSearch.toLowerCase())

    const typeFilter = typeSearch === "" || transaction.type === typeSearch

    return searchFilter && typeFilter;

  })

  const hapusTransaction = (id) => {

    setTransactions((prev) =>
      prev.filter((item) => item.id !== id)
    )
    
  }

  const totalBalance = transactions.reduce(
    (awal, transaction) => awal + (transaction.type === "Income"
      ? Number(transaction.amount)
      : -Number(transaction.amount)),
    0
  )

  const totalIncome = transactions.reduce(
    (awal, transaction) => awal + (transaction.type === "Income"
      ? Number(transaction.amount)
      : 0),
    0
  )

  const totalExpense = transactions.reduce(
    (awal, transaction) => awal + (transaction.type === "Expense"
      ? Number(transaction.amount)
      : 0),
    0
  )

  const expensePercentage = totalIncome > 0
    ? Math.round((totalExpense / totalIncome) * 100)
    : 0

  function handleNewTransaction(e) {

    e.preventDefault()

    console.log("jalan")

    if (!titleTransaction) return;
    if (!amountTransaction) return;
    if (!typeTransaction) return;
    if (!categoryTransaction) return;
    if (!dateTransaction) return;

    console.log("keuda")

    setTransactions((prev) => [
      ...prev,
      {
        id: Date.now(),
        title: titleTransaction,
        category: categoryTransaction,
        type: typeTransaction,
        date: dateTransaction,
        amount: amountTransaction,
      },
    ])

    setTitleTransaction("")
    setAmountTransaction("")
    setTypeTransaction("Expense")
    setCategoriTransaction("Makanan")
    setDateTransaction(new Date().toISOString().split("T")[0])

  }

  return (
    <div className="bg-[rgba(89,139,107,0.07)]">

      <aside className=" flex flex-col gap-2 px-4 pt-4 bg-white md:fixed md:top-0 md:left-0 md:w-53 lg:w-60 md:h-screen md:border md:border-gray-200">

        <div className="flex items-center gap-2">

          <div className="flex justify-center items-center w-10 h-10 rounded-lg bg-[rgb(89,139,107)]" >
            <span className="text-xl font-bold text-white">M</span>
          </div>

          <h2 className="text-xl font-bold ">moneta.</h2>

        </div>

        <div
          ref={navRef}
          className="overflow-hidden flex items-center md:flex-col md:mt-4">

          <div
            onClick={() => geserNav(-1)}
            className="absolute left-3 flex items-center justify-center w-6 h-6 p-1 rounded-full bg-[rgb(241,241,241)] md:hidden"
          >
            <ChevronLeft size={22} className="text-green-700" />
          </div>

          <div className="flex items-center gap-2 w-full px-4 py-4 rounded-xl bg-[rgba(38,100,53,0.1)]">

            <LayoutDashboard size={16} className="text-[rgb(89,139,107)]" />

            <a href="#" className="text-sm font-semibold text-[rgb(89,139,107)]">Dashboard</a>

          </div>

          <div className="flex items-center gap-2 w-full px-4 py-4 rounded-xl hover:bg-[rgba(38,100,53,0.1)]">

            <ArrowLeftRight size={16} className="text-[rgb(89,139,107)]" />

            <a href="#" className="text-sm font-semibold text-[rgb(89,139,107)]">Transactions</a>

          </div>

          <div className="flex items-center gap-2 w-full px-4 py-4 rounded-xl hover:bg-[rgba(38,100,53,0.1)]">

            <Tags size={16} className="text-[rgb(89,139,107)]" />

            <a href="#" className="text-sm font-semibold text-[rgb(89,139,107)]">Categories</a>

          </div>

          <div className="flex items-center gap-2 w-full px-4 py-4 rounded-xl hover:bg-[rgba(38,100,53,0.1)]">

            <ChartNoAxesCombined size={16} className="text-[rgb(89,139,107)]" />

            <a href="#" className="text-sm font-semibold text-[rgb(89,139,107)]">Reports</a>

          </div>

          <div
            onClick={() => geserNav(1)}
            className="absolute right-3 flex items-center justify-center w-6 h-6 p-1 rounded-full bg-[rgb(241,241,241)] md:hidden"
          >
            <ChevronRight size={22} className="text-green-700" />
          </div>

        </div>

        <div>


        </div>

        <div className="hidden bottom-0 left-0 right-0 items-center justify-between w-full px-4 mb-3 md:absolute md:flex">

          <div className="flex justify-center items-center w-10 h-10 rounded-full bg-[rgba(38,100,53,0.1)]">
            <span className="text-sm font-semibold text-[rgb(89,139,107)]">U</span>

          </div>

          <div>

            <h2 className="text-sm font-medium">My Account</h2>

            <p className="text-xs text-gray-500">Personal finance</p>

          </div>

          <Ellipsis size={13} className="text-gray-500" />

        </div>

      </aside>

      <main className="px-4 md:ml-53 lg:ml-60">

        <header className="flex items-center justify-between pt-4">

          <div>

            <span className="text-xs font-bold text-[rgb(89,139,107)]">PERSONAL FINANCE</span>

            <h2 className="text-xl">Dashboard</h2>

          </div>

          <button
            onClick={() => setNewTransaction(true)}
            className="flex items-center gap-2 px-3 py-4 rounded-lg bg-[rgb(89,139,107)]"
          >

            <Plus size={16} className="text-white" />

            <p className="text-sm font-bold text-white ">Add transaction</p>

          </button>

        </header>

        <div className={`${newTransaction ? "block" : "hidden"}`}>

          <div className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-screen bg-black/20"></div>

          <form
            action=""
            onSubmit={handleNewTransaction}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[99%] max-w-109 px-5 py-4 rounded-lg bg-white"
          >

            <header className="flex items-center justify-between">
              <div>

                <p className="text-[11px] font-semibold text-gray-500 tracking-wider">NEW ACTIVITY</p>

                <h2 className="text-[23px] font-[400]]">Add transaction</h2>

              </div>

              <X
                size={27}
                onClick={() => setNewTransaction(false)}
                className="p-1 text-gray-400 rounded-lg hover:bg-gray-100"
              />

            </header>

            <div className="flex flex-col">

              <label className="pt-3 pb-2 text-[13px] font-medium text-gray-500">Transaction name</label>

              <input
                type="text"
                name=""
                id=""
                value={titleTransaction}
                onChange={(e) => setTitleTransaction(e.target.value)}
                required
                className="px-3 py-3 text-[13px] font-medium text-gray-800 border border-gray-200 rounded-lg"
                placeholder="Title transaction..."
              />

              <label className="pt-3 pb-2 text-[13px] font-medium text-gray-500">Amount(IDR)</label>

              <input
                type="number"
                value={amountTransaction}
                onChange={(e) => setAmountTransaction(e.target.value)}
                required
                className="px-3 py-3 text-[13px] font-medium text-gray-800 border border-gray-200 rounded-lg"
                placeholder="0"
              />

            </div>

            <div className="flex gap-2">

              <div className="flex flex-col flex-1">

                <label className="pt-3 pb-2 text-[13px] font-medium text-gray-500">Type</label>

                <select
                  name=""
                  id=""
                  value={typeTransaction}
                  onChange={(e) => setTypeTransaction(e.target.value)}
                  className="px-3 py-3 text-[13px] font-medium text-gray-800 border border-gray-200 rounded-lg"
                >
                  <option value="Expense" className="">Expense</option>
                  <option value="Income">Income</option>
                </select>

              </div>

              <div className="flex flex-col flex-1">

                <label className="pt-3 pb-2 text-[13px] font-medium text-gray-500">Category</label>

                <select
                  name=""
                  id=""
                  value={categoryTransaction}
                  onChange={(e) => setCategoriTransaction(e.target.value)}
                  className="px-3 py-3 text-[13px] font-medium text-gray-800 border border-gray-200 rounded-lg"
                >
                  <option value="Makanan">Makanan</option>
                  <option value="Transportasi">Transportasi</option>
                  <option value="Belanja">Belanja</option>
                  <option value="Tagihan">Tagihan</option>
                  <option value="Hiburan">Hiburan</option>
                  <option value="Kesehatan">Kesehatan</option>
                  <option value="Lainnya">Lainnya</option>
                </select>

              </div>
            </div>

            <div className="flex flex-col flex-1">

              <label className="pt-3 pb-2 text-[13px] font-medium text-gray-500">Date</label>

              <input
                type="date"
                value={dateTransaction}
                onChange={(e) => setDateTransaction(e.target.value)}
                required
                className="px-3 py-3 text-[13px] font-medium text-gray-800 border border-gray-200 rounded-lg"
              />

            </div>

            <div className="flex justify-end gap-2 mt-4">

              <button
                type="button"
                onClick={() => setNewTransaction(false)}
                className={` px-4 py-2 text-xs font-medium text-gray-500 border border-gray-300 rounded-lg`}
              >Cancel</button>

              <button
                type="submit"
                className="px-4 py-2 text-xs font-medium text-white rounded-lg bg-[rgb(89,139,107)]"
              >Save transaction</button>

            </div>

          </form>
        </div>

        <section className="flex items-center justify-between mt-4 px-4 py-4 rounded-lg bg-[rgba(38,100,53,0.1)]">

          <div>

            <p className="text-sm">Your financial overview</p>

            <h2 className="text-lg">Manage your money with clarity.</h2>

            <p className="text-sm">Pantau kondisi keuanganmu dalam satu tempat.</p>

          </div>

          <div className="text-[rgba(63,133,95,0.37)]">

            <svg
              width="55"
              height="55"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.3"
              strokeLinecap="round"
            >
              <path d="
                M12 2 V22
                M2 12 H22
                M4.93 4.93 L19.07 19.07
                M19.07 4.93 L4.93 19.07
              " />
            </svg>

          </div>



        </section>

        <section className="gap-2 md:flex">

          <div className="flex flex-1 items-center justify-between mt-4 px-3 py-5 rounded-lg bg-white">

            <div className="">

              <p className="text-xs font-bold text-gray-600 ">Total balance</p>

              <span className="inline-block mt-3 text-2xl ">{totalBalance.toLocaleString("id-ID")}</span>

              <p className="mt-1 text-xs text-gray-500">Your available balance</p>

            </div>

            <Wallet size={25} className="px-1.5 py-1.5 text-blue-500 rounded-lg bg-blue-100" />

          </div>

          <div className="flex flex-1 items-center justify-between mt-4 px-3 py-5 rounded-lg bg-white">

            <div>

              <p className="text-xs font-bold text-gray-600">Total income</p>

              <span className="inline-block mt-3 text-2xl ">{totalIncome.toLocaleString("id-ID")}</span>

              <p className="mt-1 text-xs text-gray-500">Money coming in</p>

            </div>

            <TrendingUp size={25} className="px-1.5 py-1.5 text-green-500 rounded-lg bg-green-100" />

          </div>

          <div className="flex flex-1 items-center justify-between mt-4 px-3 py-5 rounded-lg bg-white">

            <div>

              <p className="text-xs font-bold text-gray-600">Total expenses</p>

              <span className="inline-block mt-3 text-2xl ">{totalExpense.toLocaleString("id-ID")}</span>

              <p className="mt-1 text-xs text-gray-500">Money going out</p>

            </div>

            <TrendingDown size={25} className="px-1.5 py-1.5 text-red-500 rounded-lg bg-red-100" />

          </div>

        </section>

        <section className="gap-3 mt-4 md:flex">

          <div className="flex-1" >

            <ExpenseOverview transactions={transactions} />

          </div>

          <div className="flex-1 h-60 px-4 py-4 rounded-lg bg-white max-md:mt-3">

            <div className="flex items-center justify-between">

              <div >

                <h2 className="text-[16px] text-gray-800">Financial summary</h2>

                <p className="text-[12px] text-gray-500">Ringkasan keuangan</p>

              </div>

              <span className="text-[25px] text-[rgb(89,139,107)]">◈</span>

            </div>

            <div className="flex justify-between mt-3">

              <p className="text-[14px] text-gray-500">Income</p>

              <span className="text-[14px] font-medium text-[rgb(89,139,107)]">Rp{totalIncome.toLocaleString("id-ID")}</span>

            </div>

            <div className="flex justify-between mt-3">

              <p className="text-[14px] text-gray-500">Expense</p>

              <span className="text-[14px] font-medium text-[rgb(139,89,89)]">Rp{totalExpense.toLocaleString("id-ID")}</span>

            </div>

            <hr className="my-2 text-gray-200" />

            <div className="flex justify-between">

              <p className="text-[15px]">Net balance</p>

              <span className="text-[17px] font-medium text-black">Rp {totalBalance.toLocaleString("id-ID")}</span>

            </div>

            <div className="mt-3">

              <div className="w-full h-2 rounded-lg bg-gray-200">
                <div
                  className={` h-2 rounded-lg bg-green-500`}
                  style={{ width: `${expensePercentage}%` }}
                ></div>
              </div>

              <p className="mt-1 text-[12px] text-gray-500">{expensePercentage}% dari pemasukan telah digunakan</p>

            </div>

          </div>

        </section>

        <section className="mt-4 border border-gray-300 rounded-lg bg-white">

          <div className="px-4 pt-4">

            <div className="flex items-center justify-between">

              <div>

                <h2 className="text-[16px]">Recent transactions</h2>

                <p className="text-[13px] text-gray-600">kelola dan pantau aktivitas keuanganmu.</p>

              </div>

              <div>

                <p className="text-[13px] text-gray-600">{filterTransactions.length} transactions</p>

              </div>

            </div>

            <div className="md:flex justify-between items-center gap-2">

              <div className="flex flex-1 items-center gap-1 mt-3 px-2 py-2 border border-gray-300 rounded-lg md:max-w-70">

                <Search size={12} className="-scale-x-100 text-gray-600" />

                <input
                  type="text"
                  onChange={(e) => setSearchTransaction(e.target.value)}
                  className="w-full text-xs outline-none" placeholder="Search transactions..."
                />

              </div>


              <nav className="flex items-center gap-2 mt-3">

                <button
                  onClick={() => setTypeSearch("")}
                  className={`px-4 py-2 text-xs font-semibold text-gray-500 rounded-lg ${typeSearch === "" ? "bg-green-100" : "bg-gray-200"}`}
                >All</button>

                <button
                  onClick={() => setTypeSearch("Income")}
                  className={`px-4 py-2 text-xs font-semibold text-gray-500 rounded-lg ${typeSearch === "Income" ? "bg-green-100" : "bg-gray-200"}`}
                >Income</button>

                <button
                  onClick={() => setTypeSearch("Expense")}
                  className={`px-4 py-2 text-xs font-semibold text-gray-500 rounded-lg ${typeSearch === "Expense" ? "bg-green-100" : "bg-gray-200"}`}
                >Expense</button>

              </nav>

            </div>

          </div>

          <table className="w-full mt-6 bg-gray-200">

            <thead className=" border-b border-gray-300 bg-gray-200">
              <tr className="">
                <th className="pl-4 py-3 text-left text-sm text-gray-500">TRANSACTION</th>
                <th className="py-3 text-left text-sm text-gray-500">CATEGORY</th>
                <th className="py-3 text-left text-sm text-gray-500">DATE</th>
                <th className="py-3 text-left text-sm text-gray-500">AMOUNT</th>
              </tr>
            </thead>

            <tbody>

              {filterTransactions.map((transaction) => (
                <tr key={transaction.id} className="text-xs border-b border-gray-400 bg-white">
                  <td className="flex items-center gap-1 pl-4 py-3 font-semibold text-gray-700">{transaction.type === "Income" ? <TrendingUp size={25} className="p-1.5 text-green-600 rounded-lg bg-green-100" /> : <TrendingDown size={25} className="p-1.5 text-red-600 rounded-lg bg-red-100" />}{transaction.title}</td>
                  <td className=" py-3 text-gray-600"><span className="px-2 py-1 rounded-md bg-gray-200">{transaction.category}</span></td>
                  <td className=" py-3">{transaction.date}</td>
                  <td className=" py-3">Rp{Number(transaction.amount).toLocaleString("id-ID")}</td>
                  <td><X size={20} onClick={() => hapusTransaction(transaction.id)} className="mr-3 p-1 text-gray-600 hover:bg-gray-200" /></td>
                </tr>
              ))}
            </tbody>
          </table>

        </section>


      </main>

      <footer className="px-4 my-5 md:ml-53 lg:ml-60">

        <div className="flex flex-col text-xs text-gray-500 md:flex-row md:justify-between md:items-center ">

          <p className="flex items-center gap-1">
            <Copyright size={13} />

            2026 Moneta Finance

          </p>

          <p>Made for better financial habits.</p>

        </div>
      </footer>
    </div>
  )
}