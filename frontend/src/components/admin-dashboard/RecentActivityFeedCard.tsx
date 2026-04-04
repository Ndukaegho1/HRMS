export interface ActivityFeedItem {
  id: string;
  title: string;
  description?: string;
  timestamp?: string;
}

interface RecentActivityFeedCardProps {
  items: ActivityFeedItem[];
}

const RecentActivityFeedCard = ({ items }: RecentActivityFeedCardProps) => {
  return (
    <div className="rounded-2xl border bg-white p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-900">Recent Activity</h2>

      <div className="mt-5 space-y-4">
        {items.length === 0 ? (
          <div className="rounded-xl bg-slate-50 px-4 py-6 text-sm text-slate-500">
            No recent activity.
          </div>
        ) : (
          items.map((item) => (
            <div key={item.id} className="rounded-xl border p-4">
              <div className="text-sm font-semibold text-slate-900">{item.title}</div>
              {item.description ? <div className="mt-1 text-sm text-slate-600">{item.description}</div> : null}
              {item.timestamp ? (
                <div className="mt-2 text-xs text-slate-500">
                  {new Date(item.timestamp).toLocaleString()}
                </div>
              ) : null}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default RecentActivityFeedCard;
