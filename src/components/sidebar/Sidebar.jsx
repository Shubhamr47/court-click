import {
  FileText,
  Grid2X2,
  MoreHorizontal,
  UserRound,
  UserRoundCog,
  UsersRound,
  WalletCards,
} from 'lucide-react'

const navItems = [
  { icon: Grid2X2, top: '154px', label: 'Dashboard' },
  { icon: UsersRound, top: '234px', label: 'Users' },
  { icon: UsersRound, top: '314px', highlighted: true, label: 'Clerks' },
  { icon: FileText, top: '394px', label: 'Orders' },
  { icon: WalletCards, top: '474px', label: 'Payments' },
  { icon: UserRoundCog, top: '554px', label: 'Profile' },
  { icon: MoreHorizontal, top: '634px', label: 'More' },
]

function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 z-30 h-[920px] w-[113px] bg-black">
      <div className="absolute left-0 top-0 h-[98px] w-[113px] bg-[linear-gradient(90deg,#511131_-124.25%,#2C1531_104.48%)]">
        <div className="absolute left-[36px] top-[19px] h-[60px] w-[41px]">
          <div className="absolute left-[4px] top-0 h-[35px] w-[33px] rounded-full border-[10px] border-white" />
          <div className="absolute left-[3px] top-[38px] h-[22px] w-[14px] -skew-y-[34deg] bg-[#f4f4f4]" />
          <div className="absolute right-[3px] top-[38px] h-[22px] w-[14px] skew-y-[34deg] bg-[#f4f4f4]" />
        </div>
      </div>

      <div className="absolute left-0 top-[152px] h-[33px] w-1 rounded-r-[17px] bg-[#fbba07]" />

      {navItems.map((item) => {
        const Icon = item.icon

        return (
          <button
            key={item.label}
            type="button"
            aria-label={item.label}
            title={item.label}
            className={`absolute left-[42px] flex h-7 w-7 items-center justify-center ${
              item.highlighted ? 'text-[#fbba07]' : 'text-[#f9f9f9]'
            }`}
            style={{ top: item.top }}
          >
            <Icon size={28} strokeWidth={item.highlighted ? 2.5 : 1.5} />
          </button>
        )
      })}

      <div className="absolute left-[37px] top-[826px] flex h-[38px] w-[38px] items-center justify-center rounded-full bg-[#e4e6e7] text-[#aeb4b7]">
        <UserRound size={30} strokeWidth={2.2} />
      </div>
    </aside>
  )
}

export default Sidebar
