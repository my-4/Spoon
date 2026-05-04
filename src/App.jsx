import { useMemo, useState } from 'react';
import {
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  childProfile,
  currentMeal,
  deviceStatus,
  intakeTrend,
  mealRecords,
  mealTypes,
  recordTabs,
  weeklySummary,
} from './data/mock';
import { cn } from './utils/style';
import { FoodBadge } from './components/FoodBadge';
import { ArrowRightIcon, BellIcon, CalendarIcon, ChevronDownIcon, DeviceIcon } from './components/Icons';
import { Modal } from './components/Modal';
import { SectionCard } from './components/SectionCard';
import { TabBar } from './components/TabBar';
import { DetailView } from './components/DetailView';

function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [recordRange, setRecordRange] = useState('本周');
  const [mealType, setMealType] = useState('全部');
  const [detailRecord, setDetailRecord] = useState(null);
  const [showDeviceModal, setShowDeviceModal] = useState(false);

  const visibleRecords = useMemo(
    () =>
      mealRecords.filter((record) => {
        const rangeMatch = record[recordRange === '本周' ? 'weekRange' : 'monthRange'] === recordRange;
        const typeMatch = mealType === '全部' ? true : record.mealType === mealType;
        return rangeMatch && typeMatch;
      }),
    [mealType, recordRange],
  );

  if (detailRecord) {
    return (
      <Shell>
        <DetailView record={detailRecord} onBack={() => setDetailRecord(null)} />
      </Shell>
    );
  }

  return (
    <Shell>
      <div className="px-4 pb-4 pt-4">
        {activeTab === 'home' && <HomePage meal={currentMeal} />}
        {activeTab === 'records' && (
          <RecordsPage
            range={recordRange}
            onRangeChange={setRecordRange}
            mealType={mealType}
            onMealTypeChange={setMealType}
            records={visibleRecords}
            onOpenDetail={(record) => setDetailRecord(record)}
          />
        )}
        {activeTab === 'trends' && <TrendsPage />}
        {activeTab === 'profile' && <ProfilePage onDeviceClick={() => setShowDeviceModal(true)} />}
      </div>
      <TabBar activeTab={activeTab} onChange={setActiveTab} />
      <Modal open={showDeviceModal} title="设备连接状态" onClose={() => setShowDeviceModal(false)}>
        <p>{deviceStatus.summary}</p>
        {deviceStatus.privacy.map((item) => (
          <p key={item}>{item}</p>
        ))}
      </Modal>
    </Shell>
  );
}

function Shell({ children }) {
  return (
    <div className="min-h-screen bg-page-glow">
      <div className="mx-auto min-h-screen w-full max-w-[430px] bg-transparent">{children}</div>
    </div>
  );
}

function PageTitle({ title, subtitle, right }) {
  return (
    <header className="mb-3 flex items-start justify-between">
      <div className="min-h-8 min-w-8" />
      <div className="text-center">
        <h1 className="text-[1.05rem] font-semibold tracking-tight text-ink">{title}</h1>
        {subtitle ? <p className="mt-2 text-[0.56rem] text-slate-400">{subtitle}</p> : null}
      </div>
      <div className="flex min-h-8 min-w-8 items-center justify-center text-brand-500">{right}</div>
    </header>
  );
}

function HomePage({ meal }) {
  return (
    <div className="space-y-3">
      <PageTitle title="首页" subtitle={`${childProfile.name} · ${meal.dateLabel} · ${meal.mealType}`} right={<BellIcon />} />

      <SectionCard className="bg-gradient-to-br from-brand-50 to-white">
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-[0.78rem] font-semibold text-ink">本餐观察结果</h2>
            <span className="rounded-full bg-white px-2.5 py-1 text-[0.44rem] text-slate-500">
              {meal.recordedAt} 记录完成
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <ResultCell title="实际摄入量" value={meal.intakeLevel} note={meal.intakeNote} />
            <ResultCell title="摄入结构" value={meal.structureStatus} note={meal.structureNote} />
            <ResultCell title="进食节奏" value={meal.paceStatus} note={meal.paceNote} />
          </div>
        </div>
      </SectionCard>

      <SectionCard>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-[0.75rem] font-semibold text-ink">本餐数据说明</h2>
          <span className="text-[0.44rem] text-slate-400">判断依据</span>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <DataCell label="有效进食次数" value={`${meal.validIntakeCount} 次`} />
          <DataCell label="本餐持续时长" value={`${meal.durationMinutes} 分钟`} />
          {meal.categories.map((item) => (
            <DataCell key={item.key} label={item.label} value={`${item.count} 勺`} />
          ))}
        </div>
      </SectionCard>

      <SectionCard className="bg-gradient-to-r from-brand-50 to-[#fffdf8]">
        <h2 className="mb-3 text-[0.75rem] font-semibold text-ink">本餐解读</h2>
        <div className="space-y-2 text-[0.5rem] leading-[1rem] text-slate-600">
          {meal.summary.map((item) => (
            <p key={item}>{item}</p>
          ))}
        </div>
      </SectionCard>

      <SectionCard>
        <h2 className="mb-3 text-[0.75rem] font-semibold text-ink">餐后建议</h2>
        <div className="space-y-2">
          {meal.suggestions.map((item) => (
            <div key={item} className="rounded-[16px] bg-soft px-3 py-2 text-[0.5rem] leading-[1rem] text-slate-600">
              {item}
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-[0.75rem] font-semibold text-ink">样本回看</h2>
          <span className="text-[0.44rem] text-slate-400">仅展示触发保存的勺面局部照片</span>
        </div>
        <div className="space-y-2">
          {meal.photoSamples.map((sample) => (
            <div key={sample.id} className="flex items-center justify-between rounded-[18px] border border-slate-100 px-3 py-3">
              <div className="flex items-center gap-2">
                <FoodBadge type="mixed" />
                <div>
                  <p className="text-[0.56rem] font-medium text-ink">{sample.category}</p>
                  <p className="text-[0.44rem] text-slate-500">{sample.time} · {sample.note}</p>
                </div>
              </div>
              <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[0.44rem] text-slate-500">局部照片</span>
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}

function RecordsPage({ range, onRangeChange, mealType, onMealTypeChange, records, onOpenDetail }) {
  return (
    <div className="space-y-3">
      <PageTitle title="记录" right={<CalendarIcon />} />

      <div className="flex items-center justify-between gap-2.5">
        <div className="flex rounded-full bg-white/80 p-1 shadow-sm">
          {recordTabs.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => onRangeChange(tab)}
              className={cn(
                'rounded-full px-4 py-2 text-[0.68rem] font-medium transition',
                range === tab ? 'bg-brand-100 text-brand-700' : 'text-slate-500',
              )}
            >
              {tab}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => onMealTypeChange(mealTypes[(mealTypes.indexOf(mealType) + 1) % mealTypes.length])}
          className="flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-[0.63rem] text-ink shadow-sm"
        >
          {mealType}
          <ChevronDownIcon />
        </button>
      </div>

      <div className="space-y-3">
        {records.map((record) => (
          <button
            key={record.id}
            type="button"
            onClick={() => onOpenDetail(record)}
            className="w-full text-left"
          >
            <SectionCard className="transition hover:-translate-y-0.5">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h2 className="text-[0.9rem] font-semibold text-ink">
                      {record.dateLabel} · {record.mealType}
                    </h2>
                    <p className="mt-1 text-[0.5rem] text-slate-400">{record.summaryLine}</p>
                  </div>
                  {record.withPhoto ? <span className="rounded-full bg-brand-50 px-2 py-1 text-[0.44rem] text-brand-700">含样本</span> : null}
                </div>
                <div className="flex flex-wrap gap-2">
                  <StatusTag text={record.intakeLevel} tone={record.intakeLevel.includes('适中') ? 'green' : 'orange'} />
                  <StatusTag text={record.structureStatus} tone={record.structureStatus.includes('协调') ? 'green' : 'orange'} />
                  <StatusTag text={record.paceStatus} tone={record.paceStatus.includes('稳定') ? 'green' : 'orange'} />
                </div>
              </div>
            </SectionCard>
          </button>
        ))}
      </div>

      <p className="pb-4 text-center text-[0.44rem] text-slate-400">带有照片样本的记录可进入本餐详情回看</p>
    </div>
  );
}

function TrendsPage() {
  return (
    <div className="space-y-3">
      <PageTitle title="趋势" subtitle={`${childProfile.name} · 多餐观察趋势`} right={<CalendarIcon />} />

      <SectionCard>
        <div className="mb-3 flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-500 text-[0.8rem] text-white">📊</div>
          <h2 className="text-[0.98rem] font-semibold text-ink">近期摄入量趋势</h2>
        </div>
        <div className="mb-2 flex items-center justify-between">
          <p className="text-[0.5rem] text-slate-500">以有效进食次数呈现最近多餐的摄入量变化</p>
          <div className="flex items-center gap-2 text-[0.5rem] text-slate-500">
            <span className="inline-block h-3 w-3 rounded-full bg-brand-400" />
            摄入量趋势
          </div>
        </div>
        <div className="h-48 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={intakeTrend} margin={{ top: 10, right: 4, left: -16, bottom: -6 }}>
              <XAxis dataKey="day" tickLine={false} axisLine={false} tick={{ fontSize: 8, fill: '#69717d' }} />
              <YAxis
                tickLine={false}
                axisLine={false}
                tick={{ fontSize: 7.5, fill: '#69717d' }}
                domain={[0, 20]}
                ticks={[5, 10, 15, 20]}
              />
              <Tooltip
                contentStyle={{
                  borderRadius: '18px',
                  border: '1px solid rgba(226,232,240,0.8)',
                  boxShadow: '0 12px 30px rgba(15,23,42,0.08)',
                }}
                formatter={(value) => [`${value} 次`, '有效进食']}
                labelFormatter={(label) => `周${label}`}
              />
              <Line type="monotone" dataKey="count" name="有效进食" stroke="#57b84a" strokeWidth={2} dot={{ r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </SectionCard>

      <SectionCard>
        <h2 className="mb-3 text-[0.98rem] font-semibold text-ink">结构趋势</h2>
        <div className="space-y-2.5">
          {weeklySummary.structureCounts.map((item) => (
            <div key={item.label} className="flex items-center justify-between rounded-[16px] bg-soft px-3 py-3">
              <span className="text-[0.56rem] text-ink">{item.label}</span>
              <span className={cn('rounded-full px-2 py-1 text-[0.44rem]', item.tone === 'green' ? 'bg-brand-100 text-brand-700' : 'bg-accent-100 text-accent-600')}>
                {item.value} 次
              </span>
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard>
        <h2 className="mb-3 text-[0.98rem] font-semibold text-ink">进食节奏趋势</h2>
        <div className="space-y-2.5">
          {weeklySummary.paceCounts.map((item) => (
            <div key={item.label} className="flex items-center justify-between rounded-[16px] bg-soft px-3 py-3">
              <span className="text-[0.56rem] text-ink">{item.label}</span>
              <span className={cn('rounded-full px-2 py-1 text-[0.44rem]', item.tone === 'green' ? 'bg-brand-100 text-brand-700' : 'bg-accent-100 text-accent-600')}>
                {item.value} 次
              </span>
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard className="bg-gradient-to-r from-brand-50 to-[#fffdf7]">
        <h2 className="mb-3 text-[0.98rem] font-semibold text-ink">阶段观察总结</h2>
        <div className="space-y-2 text-[0.56rem] leading-[1rem] text-slate-600">
          {weeklySummary.summary.map((item) => (
            <p key={item}>{item}</p>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}

function ResultCell({ title, value, note }) {
  const tone =
    value.includes('不足') || value.includes('偏快') || value.includes('偏慢') || value.includes('较高')
      ? 'orange'
      : 'green';

  return (
    <div className="rounded-[16px] bg-white/90 p-3">
      <p className="text-[0.44rem] text-slate-400">{title}</p>
      <p className={`mt-1 text-[0.7rem] font-semibold ${tone === 'orange' ? 'text-accent-600' : 'text-brand-700'}`}>{value}</p>
      <p className="mt-1 text-[0.44rem] leading-[0.8rem] text-slate-500">{note}</p>
    </div>
  );
}

function DataCell({ label, value }) {
  return (
    <div className="rounded-[16px] bg-soft px-3 py-2.5">
      <p className="text-[0.44rem] text-slate-400">{label}</p>
      <p className="mt-1 text-[0.68rem] font-semibold text-ink">{value}</p>
    </div>
  );
}

function StatusTag({ text, tone }) {
  return (
    <span
      className={cn(
        'rounded-full px-2.5 py-1 text-[0.5rem] font-medium',
        tone === 'green' ? 'bg-brand-100 text-brand-700' : 'bg-accent-100 text-accent-600',
      )}
    >
      {text}
    </span>
  );
}

function ProfilePage({ onDeviceClick }) {
  return (
    <div className="space-y-3">
      <PageTitle title="我的" />

      <SectionCard>
        <div className="flex items-center gap-3">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-100 text-[1.5rem]">👩</div>
          <div className="flex-1">
            <h2 className="text-[0.98rem] font-semibold text-ink">{childProfile.guardian}</h2>
            <p className="mt-2 text-[0.56rem] text-slate-500">已绑定孩子：{childProfile.name}</p>
          </div>
          <ArrowRightIcon />
        </div>
      </SectionCard>

      <SectionCard>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-[0.98rem] font-semibold text-ink">孩子档案</h2>
          <button type="button" className="rounded-full border border-brand-200 px-3 py-1 text-[0.5rem] font-medium text-brand-600">
            编辑
          </button>
        </div>
        <div className="grid grid-cols-2 gap-2 rounded-[18px] bg-soft p-3 md:grid-cols-4">
          <ProfileStat label="姓名" value={childProfile.name} />
          <ProfileStat label="年龄" value={childProfile.ageLabel} />
          <ProfileStat label="班级" value={childProfile.className} />
          <ProfileStat label="学校" value={childProfile.school} />
        </div>
      </SectionCard>

      <button type="button" onClick={onDeviceClick} className="w-full text-left">
        <SectionCard>
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-100 text-brand-600">
              <DeviceIcon />
            </div>
            <div className="flex-1">
              <h2 className="text-[0.98rem] font-semibold text-ink">设备连接</h2>
              <p className="mt-1 text-[0.56rem] text-slate-500">设备状态良好</p>
            </div>
            <span className="text-[0.63rem] font-medium text-brand-600">已连接</span>
            <ArrowRightIcon />
          </div>
        </SectionCard>
      </button>

      <SectionCard>
        <h2 className="mb-3 text-[0.98rem] font-semibold text-ink">设置与服务</h2>
        <div className="divide-y divide-slate-100">
          {['通知设置', '隐私与数据', '帮助与反馈'].map((item) => (
            <button key={item} type="button" className="flex w-full items-center justify-between py-3 text-left">
              <span className="text-[0.63rem] text-ink">{item}</span>
              <ArrowRightIcon />
            </button>
          ))}
        </div>
      </SectionCard>

      <button
        type="button"
        className="mb-2 w-full rounded-[20px] bg-white px-5 py-3 text-center text-[0.8rem] font-medium text-[#ff5a48] shadow-card"
      >
        退出登录
      </button>
    </div>
  );
}

function ProfileStat({ label, value }) {
  return (
    <div className="rounded-[16px] bg-white/70 px-3 py-3">
      <p className="text-[0.5rem] text-slate-400">{label}</p>
      <p className="mt-2 text-[0.8rem] font-semibold text-ink">{value}</p>
    </div>
  );
}

export default App;
