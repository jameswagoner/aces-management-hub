import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { department: "Operations", rate: 92 },
  { department: "Engineering", rate: 88 },
  { department: "Sales", rate: 76 },
  { department: "Marketing", rate: 84 },
  { department: "HR", rate: 95 },
  { department: "Finance", rate: 89 },
];

export function DepartmentChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-semibold">Completion by Department</CardTitle>
        <p className="text-sm text-muted-foreground">Current compliance rates</p>
      </CardHeader>
      <CardContent>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" horizontal={true} vertical={false} />
              <XAxis 
                type="number" 
                domain={[0, 100]}
                tick={{ fontSize: 12 }}
                tickFormatter={(value) => `${value}%`}
              />
              <YAxis 
                type="category" 
                dataKey="department" 
                tick={{ fontSize: 12 }}
                width={80}
              />
              <Tooltip 
                formatter={(value) => [`${value}%`, 'Completion Rate']}
                contentStyle={{ 
                  backgroundColor: 'hsl(var(--card))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '8px'
                }}
              />
              <Bar 
                dataKey="rate" 
                fill="hsl(var(--success))" 
                radius={[0, 4, 4, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
