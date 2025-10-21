import { supabase } from '../lib/supabase';

export const seedTasteAIScores = async () => {
  try {
    const { data: content } = await supabase
      .from('taste_feed_content')
      .select('id, primary_feed_id, creator_id');

    if (!content || content.length === 0) {
      console.log('No content found to score');
      return { success: false, message: 'No content to score' };
    }

    const styleClusters = ['minimalist', 'maximalist', 'classic', 'edgy', 'romantic', 'sporty', 'bohemian', 'streetwear'];
    const wardrobeItems = [
      ['black dress', 'leather jacket', 'white sneakers'],
      ['denim jeans', 'white tee', 'boots'],
      ['blazer', 'trousers', 'loafers'],
      ['oversized hoodie', 'cargo pants', 'jordans'],
      ['flowy dress', 'sandals', 'straw hat'],
      ['track suit', 'running shoes', 'cap'],
      ['maxi skirt', 'crop top', 'platforms'],
      ['bomber jacket', 'sneakers', 'cap']
    ];
    const peerNames = [
      ['Emma', 'Maya', 'Jordan'],
      ['Alex', 'Sofia', 'Chris'],
      ['Taylor', 'Morgan', 'Riley'],
      ['Sam', 'Casey', 'Drew'],
      ['Quinn', 'Avery', 'Harper']
    ];
    const locations = ['Los Angeles, CA', 'New York, NY', 'London, UK', 'Tokyo, Japan', 'Melbourne, Australia', 'Paris, France', 'Toronto, Canada'];

    let scoreCount = 0;

    for (const item of content) {
      const baseScore = 600 + Math.floor(Math.random() * 350);

      const score = {
        content_id: item.id,
        feed_id: item.primary_feed_id,
        creator_id: item.creator_id,
        overall_score: baseScore,
        wardrobe_match_score: Math.floor(baseScore * (0.6 + Math.random() * 0.3)),
        interaction_behavior_score: Math.floor(baseScore * (0.7 + Math.random() * 0.25)),
        peer_influence_score: Math.floor(baseScore * (0.65 + Math.random() * 0.3)),
        cultural_overlay_score: Math.floor(baseScore * (0.7 + Math.random() * 0.25)),
        style_cluster_score: Math.floor(baseScore * (0.75 + Math.random() * 0.2)),
        primary_style_cluster: styleClusters[Math.floor(Math.random() * styleClusters.length)],
        matched_items: wardrobeItems[Math.floor(Math.random() * wardrobeItems.length)],
        peer_names: peerNames[Math.floor(Math.random() * peerNames.length)],
        user_location: locations[Math.floor(Math.random() * locations.length)],
        personalization_factors: {
          saves_similar: Math.random() > 0.5,
          follows_creator: Math.random() > 0.7,
          clique_overlap: Math.floor(Math.random() * 5),
          location_relevant: Math.random() > 0.4,
          time_relevant: Math.random() > 0.5
        },
        calculated_at: new Date().toISOString()
      };

      const { data: existing } = await supabase
        .from('taste_ai_content_scores')
        .select('content_id')
        .eq('content_id', item.id)
        .maybeSingle();

      if (existing) {
        await supabase
          .from('taste_ai_content_scores')
          .update(score)
          .eq('content_id', item.id);
      } else {
        await supabase
          .from('taste_ai_content_scores')
          .insert(score);
      }

      scoreCount++;
    }

    console.log(`✅ TasteAI scores seeded for ${scoreCount} content items!`);
    return { success: true, count: scoreCount };
  } catch (error) {
    console.error('Error seeding TasteAI scores:', error);
    return { success: false, error };
  }
};
