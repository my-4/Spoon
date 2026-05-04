import { childProfile, currentMeal } from '../data/mock';
import { BackIcon } from './Icons';
import { FoodBadge } from './FoodBadge';
import { SectionCard } from './SectionCard';

export function DetailView({ record, onBack }) {
  const detail = record ?? currentMeal;

  return (
    <div className="space-y-3 px-4 pb-5 pt-4">
      <div className="flex items-center gap-2.5">
        <button
          type="button"
          onClick={onBack}
          className="flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-slate-700 shadow-sm"
        >
          <BackIcon />
        </button>
        <div>
          <h1 className="text-[0.93rem] font-semibold tracking-tight text-ink">本餐详情</h1>
          <p className="text-[0.44rem] text-slate-500">
            {childProfile.name} · {detail.dateLabel} · {detail.mealType}
          </p>
        </div>
      </div>

      <SectionCard className="bg-gradient-to-br from-brand-50 to-white">
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-[0.78rem] font-semibold text-ink">本餐观察结果</h2>
            <span className="rounded-full bg-white px-2.5 py-1 text-[0.44rem] text-slate-500">
              {detail.recordedAt} 已生成
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <ResultCell title="实际摄入量" value={detail.intakeLevel} note={detail.intakeNote ?? '基于本餐有效进食次数进行估计'} />
            <ResultCell title="摄入结构" value={detail.structureStatus} note={detail.structureNote ?? '结合标准配餐类别与实际摄入分类判断'} />
            <ResultCell title="进食节奏" value={detail.paceStatus} note={detail.paceNote ?? '基于本餐持续时长与有效进食分布估计'} />
          </div>
        </div>
      </SectionCard>

      <SectionCard>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-[0.75rem] font-semibold text-ink">本餐数据说明</h2>
          <span className="text-[0.44rem] text-slate-400">判断依据</span>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <DataCell label="有效进食次数" value={`${detail.validIntakeCount} 次`} />
          <DataCell label="本餐持续时长" value={`${detail.durationMinutes} 分钟`} />
          {detail.categories.map((item) => (
            <DataCell key={item.key} label={item.label} value={`${item.count} 勺`} />
          ))}
        </div>
      </SectionCard>

      <SectionCard className="bg-gradient-to-r from-brand-50 to-[#fffdf8]">
        <h2 className="mb-3 text-[0.75rem] font-semibold text-ink">本餐解读</h2>
        <div className="space-y-3 text-[0.5rem] leading-[1rem] text-slate-600">
          {detail.summary.map((item) => (
            <p key={item}>{item}</p>
          ))}
        </div>
      </SectionCard>

      <SectionCard>
        <h2 className="mb-3 text-[0.75rem] font-semibold text-ink">餐后建议</h2>
        <div className="space-y-2">
          {detail.suggestions.map((item) => (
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
        <div className="space-y-2.5">
          {detail.photoSamples.map((sample) => (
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
