import React from 'react';
import { Folder, DollarSign, TrendingUp, Eye, Heart, ShoppingBag, Clock } from 'lucide-react';

interface FolderEarnings {
  folderId: string;
  folderName: string;
  thumbnail: string;
  totalEarnings: number;
  monthlyEarnings: number;
  views: number;
  clones: number;
  productsSold: number;
  breakdown: {
    clones: number;
    licensing: number;
    affiliate: number;
    resale: number;
  };
  createdDate: string;
  itemCount: number;
}

interface FolderMonetizationSummaryProps {
  folders: FolderEarnings[];
}

export const FolderMonetizationSummary: React.FC<FolderMonetizationSummaryProps> = ({
  folders
}) => {
  const totalEarnings = folders.reduce((sum, f) => sum + f.totalEarnings, 0);
  const topFolder = folders.reduce((prev, current) =>
    (prev.totalEarnings > current.totalEarnings) ? prev : current
  , folders[0]);

  return (
    <div className="space-y-6">
      <Card className="bg-gradient-to-br from-purple-600 to-blue-600 text-white p-8 border-0 shadow-xl">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-3xl font-light mb-2">Folder Monetization</h2>
            <p className="text-purple-100">Track earnings by collection</p>
          </div>
          <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
            <Folder className="w-8 h-8" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
            <p className="text-purple-100 text-sm mb-1">Total Folders</p>
            <p className="text-2xl font-light">{folders.length}</p>
          </div>
          <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
            <p className="text-purple-100 text-sm mb-1">Total Earnings</p>
            <p className="text-2xl font-light">${totalEarnings.toFixed(2)}</p>
          </div>
        </div>
      </Card>

      {topFolder && (
        <Card className="p-6 bg-gradient-to-r from-yellow-50 to-orange-50 border-yellow-200">
          <div className="flex items-center gap-3 mb-4">
            <Badge className="bg-yellow-500 text-white">
              <TrendingUp className="w-3 h-3 mr-1" />
              Top Earner
            </Badge>
          </div>
          <div className="flex items-center gap-6">
            <div className="w-24 h-24 bg-gray-200 rounded-xl overflow-hidden flex-shrink-0">
              <img
                src={topFolder.thumbnail}
                alt={topFolder.folderName}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-medium text-gray-900 mb-2">{topFolder.folderName}</h3>
              <div className="flex items-center gap-6 text-sm text-gray-700">
                <span>{topFolder.itemCount} items</span>
                <span>{topFolder.clones} clones</span>
                <span>{topFolder.views} views</span>
              </div>
            </div>
            <div className="text-right">
              <p className="text-3xl font-light text-gray-900">${topFolder.totalEarnings.toFixed(2)}</p>
              <p className="text-sm text-green-600">+${topFolder.monthlyEarnings} this month</p>
            </div>
          </div>
        </Card>
      )}

      <Card className="p-6">
        <h3 className="text-xl font-light text-gray-900 mb-6">All Folders</h3>

        <div className="space-y-4">
          {folders.map((folder) => (
            <div
              key={folder.folderId}
              className="p-6 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-all"
            >
              <div className="flex items-start gap-6">
                <div className="w-20 h-20 bg-gray-200 rounded-xl overflow-hidden flex-shrink-0">
                  <img
                    src={folder.thumbnail}
                    alt={folder.folderName}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="flex-1">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h4 className="text-lg font-medium text-gray-900 mb-1">{folder.folderName}</h4>
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <span className="flex items-center gap-1">
                          <Eye className="w-4 h-4" />
                          {folder.views}
                        </span>
                        <span className="flex items-center gap-1">
                          <Heart className="w-4 h-4" />
                          {folder.clones}
                        </span>
                        <span className="flex items-center gap-1">
                          <ShoppingBag className="w-4 h-4" />
                          {folder.productsSold}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {folder.createdDate}
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-light text-gray-900 mb-1">
                        ${folder.totalEarnings.toFixed(2)}
                      </p>
                      <p className="text-sm text-green-600">
                        +${folder.monthlyEarnings.toFixed(2)} /mo
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-4 gap-4">
                    <div className="bg-white rounded-xl p-3">
                      <p className="text-xs text-gray-600 mb-1">Clones</p>
                      <p className="text-lg font-medium text-gray-900">${folder.breakdown.clones.toFixed(2)}</p>
                    </div>
                    <div className="bg-white rounded-xl p-3">
                      <p className="text-xs text-gray-600 mb-1">Licensing</p>
                      <p className="text-lg font-medium text-gray-900">${folder.breakdown.licensing.toFixed(2)}</p>
                    </div>
                    <div className="bg-white rounded-xl p-3">
                      <p className="text-xs text-gray-600 mb-1">Affiliate</p>
                      <p className="text-lg font-medium text-gray-900">${folder.breakdown.affiliate.toFixed(2)}</p>
                    </div>
                    <div className="bg-white rounded-xl p-3">
                      <p className="text-xs text-gray-600 mb-1">Resale</p>
                      <p className="text-lg font-medium text-gray-900">${folder.breakdown.resale.toFixed(2)}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};
