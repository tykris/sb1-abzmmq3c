import { useState } from 'react';
import { Upload, Plus, X, AlertTriangle, CheckCircle, Users, Award, Sparkles, TrendingUp } from 'lucide-react';

interface Collaborator {
  id: string;
  name: string;
  role: string;
  type: 'designer' | 'artisan' | 'cultural_advisor' | 'photographer';
}

interface TaggedItem {
  id: string;
  name: string;
  brand: string;
  price: number;
  cultural_origin?: string;
}

interface POVDraft {
  title: string;
  description: string;
  location: string;
  tagged_items: TaggedItem[];
  collaborators: Collaborator[];
  media_files: string[];
}

type FlowStage = 'upload' | 'ai_scan' | 'attribution' | 'clique_review' | 'ambassador_review' | 'approved' | 'published';

export default function BrandPOVUploadFlow() {
  const [currentStage, setCurrentStage] = useState<FlowStage>('upload');
  const [povDraft, setPovDraft] = useState<POVDraft>({
    title: '',
    description: '',
    location: '',
    tagged_items: [],
    collaborators: [],
    media_files: [],
  });

  const [aiScanResult, setAiScanResult] = useState({
    detected_terms: ['Aso Oke fabric', 'Lagos street market', 'Ankara patterns', 'Nigerian fashion heritage'],
    cultural_flags: [
      { term: 'Aso Oke fabric', culture: 'Nigerian (Yoruba)', sensitivity: 'high' },
      { term: 'Ankara patterns', culture: 'West African', sensitivity: 'medium' },
    ],
    attribution_required: true,
    severity: 'medium',
  });

  const [attribution, setAttribution] = useState('');
  const [showAttributionBuilder, setShowAttributionBuilder] = useState(false);

  const handleAddCollaborator = () => {
    const newCollaborator: Collaborator = {
      id: Math.random().toString(36).substr(2, 9),
      name: '',
      role: '',
      type: 'designer',
    };
    setPovDraft({
      ...povDraft,
      collaborators: [...povDraft.collaborators, newCollaborator],
    });
  };

  const handleRemoveCollaborator = (id: string) => {
    setPovDraft({
      ...povDraft,
      collaborators: povDraft.collaborators.filter(c => c.id !== id),
    });
  };

  const handleUpdateCollaborator = (id: string, field: keyof Collaborator, value: string) => {
    setPovDraft({
      ...povDraft,
      collaborators: povDraft.collaborators.map(c =>
        c.id === id ? { ...c, [field]: value } : c
      ),
    });
  };

  const handleSubmitForScan = () => {
    setCurrentStage('ai_scan');
  };

  const handleAddAttributionNow = () => {
    setShowAttributionBuilder(true);
  };

  const handleSaveDraft = () => {
    alert('Draft saved. You can return later to add attribution.');
  };

  const handleSubmitAttribution = () => {
    setCurrentStage('clique_review');
    setShowAttributionBuilder(false);
  };

  const handleApproveClique = () => {
    setCurrentStage('ambassador_review');
  };

  const handleApproveAmbassador = () => {
    setCurrentStage('approved');
  };

  const handlePublish = () => {
    setCurrentStage('published');
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Progress Indicator */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-900">Brand POV Quality Control Flow</h2>
          <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium capitalize">
            {currentStage.replace('_', ' ')}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {['upload', 'ai_scan', 'attribution', 'clique_review', 'ambassador_review', 'approved', 'published'].map((stage, index) => {
            const isActive = stage === currentStage;
            const isCompleted = ['upload', 'ai_scan', 'attribution', 'clique_review', 'ambassador_review', 'approved', 'published'].indexOf(currentStage) > index;

            return (
              <div
                key={stage}
                className={`flex-1 h-2 rounded-full transition-all ${
                  isCompleted ? 'bg-green-500' : isActive ? 'bg-blue-500' : 'bg-gray-200'
                }`}
              />
            );
          })}
        </div>

        <div className="flex items-center justify-between mt-2 text-xs text-gray-600">
          <span>Upload</span>
          <span>AI Scan</span>
          <span>Attribution</span>
          <span>Clique</span>
          <span>Ambassador</span>
          <span>Approved</span>
          <span>Published</span>
        </div>
      </div>

      {/* Stage 1: Brand Upload */}
      {currentStage === 'upload' && (
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
              <Upload className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900">Stage 1: Upload POV Draft</h3>
              <p className="text-sm text-gray-600">Brand creates campaign content</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Campaign Title</label>
              <input
                type="text"
                value={povDraft.title}
                onChange={(e) => setPovDraft({ ...povDraft, title: e.target.value })}
                placeholder="POV: Lagos Street Elegance"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
              <textarea
                value={povDraft.description}
                onChange={(e) => setPovDraft({ ...povDraft, description: e.target.value })}
                placeholder="Highlight Dior tailoring in the context of Nigerian cultural fashion during Lagos Fashion Week..."
                rows={4}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
              <input
                type="text"
                value={povDraft.location}
                onChange={(e) => setPovDraft({ ...povDraft, location: e.target.value })}
                placeholder="Lagos, Nigeria"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-sm font-medium text-gray-700">Collaborators</label>
                <button
                  onClick={handleAddCollaborator}
                  className="px-3 py-1 text-sm bg-blue-500 text-white rounded-lg hover:bg-blue-600 flex items-center gap-1"
                >
                  <Plus className="w-4 h-4" />
                  Add Collaborator
                </button>
              </div>

              {povDraft.collaborators.length === 0 ? (
                <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 text-center">
                  <Users className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">No collaborators added yet</p>
                  <p className="text-xs text-gray-500 mt-1">Add local designers, artisans, or cultural advisors</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {povDraft.collaborators.map((collaborator) => (
                    <div key={collaborator.id} className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                      <div className="flex items-start gap-3">
                        <div className="flex-1 grid grid-cols-3 gap-3">
                          <input
                            type="text"
                            value={collaborator.name}
                            onChange={(e) => handleUpdateCollaborator(collaborator.id, 'name', e.target.value)}
                            placeholder="Name"
                            className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          />
                          <input
                            type="text"
                            value={collaborator.role}
                            onChange={(e) => handleUpdateCollaborator(collaborator.id, 'role', e.target.value)}
                            placeholder="Role"
                            className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          />
                          <select
                            value={collaborator.type}
                            onChange={(e) => handleUpdateCollaborator(collaborator.id, 'type', e.target.value)}
                            className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          >
                            <option value="designer">Designer</option>
                            <option value="artisan">Artisan</option>
                            <option value="cultural_advisor">Cultural Advisor</option>
                            <option value="photographer">Photographer</option>
                          </select>
                        </div>
                        <button
                          onClick={() => handleRemoveCollaborator(collaborator.id)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                        >
                          <X className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-sm text-blue-900">
                <strong>Next Step:</strong> Your POV will be automatically scanned by our AI Authenticity system
                to detect cultural content and ensure proper attribution.
              </p>
            </div>

            <button
              onClick={handleSubmitForScan}
              disabled={!povDraft.title || !povDraft.description || !povDraft.location}
              className={`w-full py-3 rounded-lg font-semibold flex items-center justify-center gap-2 ${
                !povDraft.title || !povDraft.description || !povDraft.location
                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  : 'bg-blue-600 text-white hover:bg-blue-700'
              }`}
            >
              Submit for AI Scan
              <Upload className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      {/* Stage 2: AI Authenticity Scan Modal */}
      {currentStage === 'ai_scan' && (
        <div className="bg-white rounded-xl border-2 border-yellow-300 shadow-xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-yellow-500 rounded-full flex items-center justify-center">
              <AlertTriangle className="w-7 h-7 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900">Stage 2: AI Authenticity Scan</h3>
              <p className="text-sm text-yellow-700">Cultural content detected - Attribution required</p>
            </div>
          </div>

          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 mb-6">
            <div className="flex items-start gap-3 mb-4">
              <AlertTriangle className="w-6 h-6 text-yellow-600 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <h4 className="font-semibold text-yellow-900 mb-2">Cultural Content Detected</h4>
                <p className="text-sm text-yellow-800 mb-3">
                  Your POV references Nigerian traditional fashion (Aso Oke, Ankara). Attribution is required
                  before publication.
                </p>
              </div>
            </div>

            <div className="mb-4">
              <p className="text-sm font-medium text-gray-700 mb-2">Detected Cultural Terms:</p>
              <div className="flex flex-wrap gap-2">
                {aiScanResult.detected_terms.map((term, i) => (
                  <span key={i} className="px-3 py-1 bg-white border border-yellow-300 rounded-full text-sm text-yellow-900">
                    {term}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <p className="text-sm font-medium text-gray-700 mb-2">Cultural Flags:</p>
              <div className="space-y-2">
                {aiScanResult.cultural_flags.map((flag, i) => (
                  <div key={i} className="bg-white border border-yellow-300 rounded-lg p-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-gray-900">{flag.term}</p>
                        <p className="text-sm text-gray-600">{flag.culture} tradition</p>
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        flag.sensitivity === 'high' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'
                      }`}>
                        {flag.sensitivity} sensitivity
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
            <div className="flex items-center gap-2 mb-2">
              <X className="w-5 h-5 text-red-600" />
              <p className="font-semibold text-red-900">Cannot Publish Without Attribution</p>
            </div>
            <p className="text-sm text-red-800">
              Content flagged for cultural sensitivity. You must add proper attribution to continue.
            </p>
          </div>

          <div className="flex gap-3">
            <button
              onClick={handleAddAttributionNow}
              className="flex-1 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 flex items-center justify-center gap-2"
            >
              <CheckCircle className="w-5 h-5" />
              Add Attribution Now
            </button>
            <button
              onClick={handleSaveDraft}
              className="flex-1 py-3 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300"
            >
              Save Draft
            </button>
          </div>
        </div>
      )}

      {/* Attribution Template Builder Modal */}
      {showAttributionBuilder && (
        <div className="bg-white rounded-xl border border-gray-200 shadow-xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900">Stage 3: Attribution Template Builder</h3>
              <p className="text-sm text-gray-600">Add cultural attribution to your campaign</p>
            </div>
          </div>

          {/* Cultural Practices Dropdown */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Cultural Practices Detected (Select to Attribute)
            </label>
            <div className="space-y-2">
              {aiScanResult.cultural_flags.map((flag, i) => (
                <label key={i} className="flex items-center gap-3 p-3 bg-gray-50 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-100">
                  <input
                    type="checkbox"
                    defaultChecked
                    className="w-4 h-4 text-green-600 rounded focus:ring-2 focus:ring-green-500"
                  />
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{flag.term}</p>
                    <p className="text-xs text-gray-600">{flag.culture} tradition</p>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    flag.sensitivity === 'high' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'
                  }`}>
                    {flag.sensitivity} sensitivity
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* AI-Suggested Attribution */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm font-medium text-blue-900">AI-Suggested Respectful Credit Line:</p>
              <button
                onClick={() => setAttribution("This campaign was created in collaboration with Lagos-based designers Folake Coker, Nike Davies-Okundaye, and Deola Sagoe. Inspired by traditional Aso Oke and Ankara heritage, celebrating Nigerian craftsmanship. A portion of proceeds benefits the Aso Oke Collective Lagos artisan community.")}
                className="text-xs text-blue-600 hover:text-blue-700 font-medium"
              >
                Use Template
              </button>
            </div>
            <p className="text-sm text-blue-800 italic">
              "This campaign was created in collaboration with Lagos-based designers [Folake Coker, Nike Davies-Okundaye, Deola Sagoe].
              Inspired by traditional Aso Oke and Ankara heritage, celebrating Nigerian craftsmanship. A portion of proceeds
              benefits the Aso Oke Collective Lagos artisan community."
            </p>
          </div>

          {/* Collaborator Tagging */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Tag Collaborators & Cultural Partners
            </label>
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
              {povDraft.collaborators.length > 0 ? (
                <div className="space-y-2">
                  {povDraft.collaborators.map((collab) => (
                    <label key={collab.id} className="flex items-center gap-3 p-2 bg-white rounded-lg cursor-pointer hover:bg-gray-50">
                      <input
                        type="checkbox"
                        defaultChecked
                        className="w-4 h-4 text-green-600 rounded focus:ring-2 focus:ring-green-500"
                      />
                      <div className="flex-1">
                        <p className="font-medium text-gray-900">{collab.name || 'Unnamed Collaborator'}</p>
                        <p className="text-xs text-gray-600">{collab.role} • {collab.type}</p>
                      </div>
                      <span className="text-xs text-gray-500">Will receive attribution</span>
                    </label>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-gray-600 text-center">
                  No collaborators added. Return to upload stage to add collaborators.
                </p>
              )}
            </div>
            <p className="text-xs text-gray-500 mt-2">
              Tagged collaborators will be linked in attribution metadata and appear in campaign credits
            </p>
          </div>

          {/* Attribution Statement Input */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">Your Attribution Statement</label>
            <textarea
              value={attribution}
              onChange={(e) => setAttribution(e.target.value)}
              placeholder="Enter your attribution statement..."
              rows={4}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <p className="text-xs text-gray-500 mt-1">
              Include: collaborator names, cultural traditions referenced, and community benefit details
            </p>
          </div>

          {/* Best Practices */}
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
            <div className="flex items-start gap-2">
              <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-green-900 mb-1">What Makes Good Attribution:</p>
                <ul className="text-sm text-green-800 space-y-1">
                  <li>• Names specific collaborators and their roles</li>
                  <li>• Acknowledges cultural origins and traditions</li>
                  <li>• Mentions community benefit or revenue sharing</li>
                  <li>• Shows respect for sacred or ceremonial elements</li>
                </ul>
              </div>
            </div>
          </div>

          {/* System Hook Info */}
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 mb-4">
            <p className="text-xs text-gray-600">
              <strong>System Hook:</strong> Attribution metadata will be linked to POV object in database.
              Tagged collaborators will be notified and appear in cultural credit ledger.
            </p>
          </div>

          <button
            onClick={handleSubmitAttribution}
            disabled={!attribution}
            className={`w-full py-3 rounded-lg font-semibold ${
              !attribution
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-green-600 text-white hover:bg-green-700'
            }`}
          >
            Submit Attribution & Continue to Review
          </button>
        </div>
      )}

      {/* Stage 4: Clique+ Review */}
      {currentStage === 'clique_review' && (
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-purple-500 rounded-full flex items-center justify-center">
              <Users className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900">Stage 4: Clique+ Community Test</h3>
              <p className="text-sm text-gray-600">Local tastemakers validate cultural authenticity</p>
            </div>
          </div>

          {/* Preview with Clique+ */}
          <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 mb-6">
            <div className="flex items-center gap-2 mb-3">
              <Users className="w-5 h-5 text-purple-600" />
              <p className="font-semibold text-purple-900">Preview this campaign with Clique+: Lagos Curators</p>
            </div>
            <p className="text-sm text-purple-800 mb-3">
              Your POV has been shared as a private preview folder with 12 community members from Lagos Fashion Curators clique.
              They have 24 hours to review and provide feedback.
            </p>
            <div className="bg-white rounded-lg p-3 border border-purple-300">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700">Preview Status:</span>
                <span className="text-sm font-medium text-purple-700">Active (18 hours remaining)</span>
              </div>
            </div>
          </div>

          {/* Vote Results */}
          <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="font-semibold text-gray-900">Lagos Fashion Curators</p>
                <p className="text-sm text-gray-600">12 reviewers from Lagos community</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-600">Approval Rate</p>
                <p className="text-3xl font-bold text-purple-600">67%</p>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-3 mb-4">
              <div className="bg-green-50 border border-green-200 rounded-lg p-3 text-center">
                <CheckCircle className="w-6 h-6 text-green-600 mx-auto mb-1" />
                <p className="text-2xl font-bold text-green-700">8</p>
                <p className="text-xs text-gray-600">Authentic</p>
              </div>
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 text-center">
                <AlertTriangle className="w-6 h-6 text-yellow-600 mx-auto mb-1" />
                <p className="text-2xl font-bold text-yellow-700">3</p>
                <p className="text-xs text-gray-600">Needs Context</p>
              </div>
              <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-center">
                <X className="w-6 h-6 text-red-600 mx-auto mb-1" />
                <p className="text-2xl font-bold text-red-700">1</p>
                <p className="text-xs text-gray-600">Feels Off</p>
              </div>
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 text-center">
                <X className="w-6 h-6 text-gray-400 mx-auto mb-1" />
                <p className="text-2xl font-bold text-gray-700">0</p>
                <p className="text-xs text-gray-600">Tone-Deaf</p>
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Minimum Threshold Required:</span>
                <span className="font-medium text-gray-900">70% Authentic or Above</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '67%' }}></div>
              </div>
              <p className="text-xs text-gray-600 mt-1">Currently at 67% - just below threshold</p>
            </div>
          </div>

          {/* Feedback Panel */}
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
            <div className="flex items-center gap-2 mb-3">
              <AlertTriangle className="w-5 h-5 text-yellow-600" />
              <p className="font-semibold text-yellow-900">Community Feedback Panel</p>
            </div>
            <p className="text-sm text-yellow-800 mb-3">
              Votes + comments collected within 24 hrs. Below are key suggestions:
            </p>
            <div className="space-y-3">
              <div className="bg-white rounded-lg p-3 border border-yellow-300">
                <div className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-gray-700">"Feature Lagos artisans prominently in the campaign"</p>
                </div>
              </div>
              <div className="bg-white rounded-lg p-3 border border-yellow-300">
                <div className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-gray-700">"Show street markets and local fashion scene authentically"</p>
                </div>
              </div>
              <div className="bg-white rounded-lg p-3 border border-yellow-300">
                <div className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-gray-700">"Add behind-the-scenes of collaboration process"</p>
                </div>
              </div>
            </div>
          </div>

          {/* System Hook Info */}
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 mb-4">
            <p className="text-xs text-gray-600">
              <strong>System Hook:</strong> Private preview folder created. Votes + comments collected within 24 hours.
              Minimum 70% authentic threshold required to proceed automatically. Below threshold triggers Ambassador review.
            </p>
          </div>

          <button
            onClick={handleApproveClique}
            className="w-full py-3 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700"
          >
            Revise & Submit to Ambassador Review
          </button>
        </div>
      )}

      {/* Stage 5: Ambassador Review Panel */}
      {currentStage === 'ambassador_review' && (
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center">
              <Award className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900">Stage 5: Ambassador Review Panel</h3>
              <p className="text-sm text-gray-600">Expert validation of cultural respect and accuracy</p>
            </div>
          </div>

          {/* Campaign Flagged Notice */}
          <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 mb-6">
            <div className="flex items-center gap-2 mb-2">
              <AlertTriangle className="w-5 h-5 text-orange-600" />
              <p className="font-semibold text-orange-900">Campaign Flagged for Ambassador Review</p>
            </div>
            <p className="text-sm text-orange-800">
              Your POV did not meet the 70% threshold in Clique+ review (67%). It has been escalated to a Cultural
              Ambassador for expert validation.
            </p>
          </div>

          {/* Ambassador Profile */}
          <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6">
            <div className="flex items-center gap-3 mb-4">
              <Award className="w-8 h-8 text-orange-600" />
              <div>
                <p className="font-semibold text-gray-900">Chimamanda N. (Cultural Ambassador)</p>
                <p className="text-sm text-gray-600">Nigerian Fashion & Cultural Heritage Expert</p>
                <p className="text-xs text-gray-500 mt-1">Reviewing POV with attribution details</p>
              </div>
            </div>

            {/* Assessment Scores */}
            <div className="grid grid-cols-3 gap-3 mb-4">
              <div className="bg-green-50 border border-green-200 rounded-lg p-3 text-center">
                <p className="text-2xl font-bold text-green-600">95</p>
                <p className="text-xs text-gray-600">Cultural Accuracy</p>
              </div>
              <div className="bg-green-50 border border-green-200 rounded-lg p-3 text-center">
                <p className="text-2xl font-bold text-green-600">97</p>
                <p className="text-xs text-gray-600">Respect Score</p>
              </div>
              <div className="bg-green-50 border border-green-200 rounded-lg p-3 text-center">
                <p className="text-2xl font-bold text-green-600">93</p>
                <p className="text-xs text-gray-600">Attribution Quality</p>
              </div>
            </div>

            {/* Ambassador Statement */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
              <p className="text-sm font-medium text-blue-900 mb-2">Ambassador Statement:</p>
              <p className="text-sm text-gray-700 italic">
                "Excellent revision! Dior has shown exceptional respect for Nigerian heritage. This demonstrates
                how global brands can engage authentically with cultural traditions."
              </p>
            </div>

            {/* Feedback Form Actions */}
            <div className="space-y-3">
              <p className="text-sm font-medium text-gray-700">Ambassador Decision:</p>

              <button className="w-full p-4 bg-green-50 border-2 border-green-500 rounded-lg text-left hover:bg-green-100 transition-colors">
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-green-900">Approve ✅</p>
                    <p className="text-sm text-green-700">Campaign meets cultural standards and respects traditions</p>
                  </div>
                </div>
              </button>

              <button className="w-full p-4 bg-yellow-50 border-2 border-yellow-300 rounded-lg text-left hover:bg-yellow-100 transition-colors">
                <div className="flex items-center gap-3">
                  <AlertTriangle className="w-6 h-6 text-yellow-600 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-yellow-900">Suggest Edits ✍️</p>
                    <p className="text-sm text-yellow-700">Minor adjustments needed before approval</p>
                  </div>
                </div>
              </button>

              <button className="w-full p-4 bg-red-50 border-2 border-red-300 rounded-lg text-left hover:bg-red-100 transition-colors">
                <div className="flex items-center gap-3">
                  <X className="w-6 h-6 text-red-600 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-red-900">Reject ❌</p>
                    <p className="text-sm text-red-700">Significant cultural issues require major revision</p>
                  </div>
                </div>
              </button>
            </div>
          </div>

          {/* Approval Result */}
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle className="w-6 h-6 text-green-600" />
              <p className="font-semibold text-green-900">Ambassador Endorsement Granted!</p>
            </div>
            <p className="text-sm text-green-800 mb-3">
              Your campaign will display the Cultural Ambassador Certification badge publicly.
            </p>
            <div className="bg-white rounded-lg p-3 border border-green-300">
              <p className="text-xs text-gray-600">
                <strong>Review logged into Cultural Sensitivity Ledger (LOOP™ Memory)</strong><br/>
                This approval is permanently recorded for transparency and future reference.
              </p>
            </div>
          </div>

          {/* System Hook Info */}
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 mb-4">
            <p className="text-xs text-gray-600">
              <strong>System Hook:</strong> Review logged into Cultural Sensitivity Ledger (LOOP™ Memory).
              Brand notified via dashboard: "Ambassador feedback received – update recommended."
              Approval triggers Ambassador badge and algorithm boost.
            </p>
          </div>

          <button
            onClick={handleApproveAmbassador}
            className="w-full py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 flex items-center justify-center gap-2"
          >
            <CheckCircle className="w-5 h-5" />
            Continue to Final Approval
          </button>
        </div>
      )}

      {/* Stage 6: Final Publish Screen */}
      {currentStage === 'approved' && (
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900">Stage 6: Final Publish Screen</h3>
              <p className="text-sm text-gray-600">Ready for publication with cultural certification</p>
            </div>
          </div>

          {/* POV Preview Player */}
          <div className="bg-gray-900 rounded-xl overflow-hidden mb-6">
            <div className="aspect-[9/16] max-w-sm mx-auto bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center relative">
              <Play className="w-16 h-16 text-white opacity-80" />
              <div className="absolute top-4 left-4 right-4">
                <div className="flex items-center justify-between">
                  <div className="bg-black/60 backdrop-blur-sm px-3 py-1 rounded-full">
                    <p className="text-white text-sm font-medium">POV: Lagos Street Elegance</p>
                  </div>
                  <div className="flex gap-2">
                    <div className="bg-green-500 px-3 py-1 rounded-full flex items-center gap-1">
                      <CheckCircle className="w-4 h-4 text-white" />
                      <span className="text-white text-xs font-medium">Culturally Endorsed</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute bottom-4 left-4 right-4">
                <div className="bg-black/60 backdrop-blur-sm rounded-lg p-3">
                  <p className="text-white font-semibold text-sm mb-1">@Dior</p>
                  <p className="text-white text-xs opacity-90">
                    In collaboration with Folake Coker, Nike Davies-Okundaye, and Deola Sagoe.
                    Inspired by traditional Aso Oke and Ankara heritage, celebrating Nigerian craftsmanship.
                  </p>
                </div>
              </div>
            </div>
            <p className="text-center text-gray-400 text-xs py-2">Final POV Preview (Post-Validation)</p>
          </div>

          {/* Tags & Badges */}
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-lg p-6 mb-6">
            <h4 className="font-semibold text-green-900 mb-4">Badges Earned:</h4>
            <div className="flex flex-wrap gap-2 mb-6">
              <div className="px-4 py-2 bg-white border-2 border-green-500 rounded-lg flex items-center gap-2 shadow-sm">
                <Award className="w-5 h-5 text-green-600" />
                <span className="font-medium text-green-900">Culturally Endorsed ✅</span>
              </div>
              <div className="px-4 py-2 bg-white border border-green-300 rounded-lg flex items-center gap-2">
                <Users className="w-5 h-5 text-green-600" />
                <span className="font-medium text-green-900">Community Favorite</span>
              </div>
              <div className="px-4 py-2 bg-white border border-green-300 rounded-lg flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-green-600" />
                <span className="font-medium text-green-900">Ethical Partner</span>
              </div>
            </div>

            {/* Attribution Credits */}
            <div className="bg-white border border-green-200 rounded-lg p-4">
              <p className="text-sm font-medium text-gray-700 mb-2">Attribution Credits (Displayed Under POV Title):</p>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  <span className="text-sm text-gray-900">Folake Coker (Lagos Designer)</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  <span className="text-sm text-gray-900">Nike Davies-Okundaye (Textile Artist)</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  <span className="text-sm text-gray-900">Deola Sagoe (Fashion Designer)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Revenue Forecast Widget */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg p-6 mb-6">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-6 h-6" />
              <h4 className="font-semibold text-lg">Revenue Forecast</h4>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="bg-white/20 rounded-lg p-4">
                <p className="text-sm text-blue-100 mb-1">Expected Reach</p>
                <p className="text-3xl font-bold">3.4M</p>
                <p className="text-xs text-blue-100 mt-1">Users across 23 countries</p>
              </div>
              <div className="bg-white/20 rounded-lg p-4">
                <p className="text-sm text-blue-100 mb-1">Clone ROI</p>
                <p className="text-3xl font-bold">$1.2M</p>
                <p className="text-xs text-blue-100 mt-1">Est. from clone sales</p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="bg-white/20 rounded-lg p-3 text-center">
                <p className="text-2xl font-bold">2.5x</p>
                <p className="text-xs text-blue-100">Algorithm Boost</p>
              </div>
              <div className="bg-white/20 rounded-lg p-3 text-center">
                <p className="text-2xl font-bold">12.7%</p>
                <p className="text-xs text-blue-100">Est. Clone Rate</p>
              </div>
              <div className="bg-white/20 rounded-lg p-3 text-center">
                <p className="text-2xl font-bold">+15</p>
                <p className="text-xs text-blue-100">Trust Score</p>
              </div>
            </div>
          </div>

          {/* System Hook Info */}
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 mb-6">
            <p className="text-xs text-gray-600">
              <strong>System Hook:</strong> On publish → POV distributed into feeds, TrendMap, and Clone Commerce.
              Attribution metadata linked. Royalty routing activated for clone sales.
            </p>
          </div>

          {/* Publish Options */}
          <div className="flex gap-3">
            <button
              onClick={handlePublish}
              className="flex-1 py-3 bg-black text-white rounded-lg font-semibold hover:bg-gray-800 flex items-center justify-center gap-2"
            >
              <CheckCircle className="w-5 h-5" />
              Publish Now
            </button>
            <button className="flex-1 py-3 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300 flex items-center justify-center gap-2">
              <Upload className="w-5 h-5" />
              Schedule for Later
            </button>
          </div>
        </div>
      )}

      {/* Stage 6: Published */}
      {currentStage === 'published' && (
        <div className="bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl p-8 text-center">
          <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-10 h-10 text-green-600" />
          </div>
          <h2 className="text-3xl font-bold mb-2">Campaign Published!</h2>
          <p className="text-green-100 mb-6">
            Your POV is now live with Ambassador Certification badge
          </p>

          <div className="bg-white/20 rounded-lg p-6 text-left">
            <h4 className="font-semibold mb-3">Published Across:</h4>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5" />
                <span>POV Feed (Global Fashion POVs category)</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5" />
                <span>TrendMap (Featured on Lagos cultural map)</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5" />
                <span>Clone Commerce (One-click shopping enabled)</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
