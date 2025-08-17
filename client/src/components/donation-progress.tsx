import { useQuery } from "@tanstack/react-query";
import { Progress } from "@/components/ui/progress";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign, Target, TrendingUp, Users } from "lucide-react";

interface DonationProgressProps {
  goal?: number;
  showDetails?: boolean;
  className?: string;
}

export default function DonationProgress({ 
  goal = 100000, 
  showDetails = true,
  className = ""
}: DonationProgressProps) {
  const { data: donationData, isLoading } = useQuery<{ total: number }>({
    queryKey: ["/api/donations/total"],
  });

  const currentAmount = donationData?.total || 0;
  const progressPercentage = Math.min((currentAmount / goal) * 100, 100);
  const remaining = Math.max(goal - currentAmount, 0);

  if (isLoading) {
    return (
      <Card className={className}>
        <CardContent className="p-6">
          <div className="animate-pulse">
            <div className="h-4 bg-gray-200 rounded mb-2"></div>
            <div className="h-8 bg-gray-200 rounded mb-4"></div>
            <div className="h-4 bg-gray-200 rounded"></div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className={`${className} border-primary border-2`} data-testid="donation-progress-card">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl text-primary flex items-center justify-center">
          <Target className="w-6 h-6 mr-2" />
          Donation Progress
        </CardTitle>
        <CardDescription>
          Help us reach our goal for well and septic installation
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm text-gray-600">
            <span data-testid="current-amount">${currentAmount.toLocaleString()}</span>
            <span data-testid="goal-amount">${goal.toLocaleString()}</span>
          </div>
          <Progress 
            value={progressPercentage} 
            className="h-4"
            data-testid="progress-bar"
          />
          <div className="text-center">
            <span className="text-2xl font-bold text-primary" data-testid="progress-percentage">
              {progressPercentage.toFixed(1)}%
            </span>
            <span className="text-gray-600 ml-2">complete</span>
          </div>
        </div>

        {showDetails && (
          <>
            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <div className="flex items-center justify-center mb-2">
                  <DollarSign className="w-5 h-5 text-primary" />
                </div>
                <div className="text-2xl font-bold text-primary" data-testid="amount-raised">
                  ${currentAmount.toLocaleString()}
                </div>
                <div className="text-sm text-gray-600">Raised so far</div>
              </div>
              
              <div className="text-center p-4 bg-orange-50 rounded-lg">
                <div className="flex items-center justify-center mb-2">
                  <TrendingUp className="w-5 h-5 text-orange-600" />
                </div>
                <div className="text-2xl font-bold text-orange-600" data-testid="amount-remaining">
                  ${remaining.toLocaleString()}
                </div>
                <div className="text-sm text-gray-600">Still needed</div>
              </div>
            </div>

            {/* What this funds */}
            <div className="bg-neutral p-4 rounded-lg">
              <h4 className="font-semibold text-gray-800 mb-3 flex items-center">
                <Users className="w-5 h-5 mr-2 text-primary" />
                This Will Fund:
              </h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Purchase of nearly 100 acres in Colorado near the Rio Grande River</li>
                <li>• Legal fees and closing costs for land acquisition</li>
                <li>• Initial site surveys and permits</li>
                <li>• Foundation for building our tiny home community</li>
              </ul>
            </div>

            {/* Impact message */}
            <div className="text-center p-4 bg-primary text-white rounded-lg">
              <p className="text-sm">
                Once we reach our goal, we will purchase the land and immediately begin 
                infrastructure development, followed by building the first tiny homes.
              </p>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}