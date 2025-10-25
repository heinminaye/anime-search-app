import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Button, Card, Row, Col, Tag, Spin, Alert, Divider } from 'antd';
import { ArrowLeftOutlined, PlayCircleOutlined } from '@ant-design/icons';
import { getAnimeById } from '../utils/api';
import type { Anime } from '../types/anime';

const DetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [anime, setAnime] = useState<Anime | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchAnime = async () => {
      if (!id) return;
      
      try {
        setLoading(true);
        const response = await getAnimeById(parseInt(id));
        setAnime(response.data);
      } catch (err) {
        console.log(err)
        setError('Failed to fetch anime details');
      } finally {
        setLoading(false);
      }
    };

    fetchAnime();
  }, [id]);

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '50px' }}>
        <Spin size="large" />
      </div>
    );
  }

  if (error || !anime) {
    return (
      <div style={{ padding: '24px' }}>
        <Alert
          message="Error"
          description={error || 'Anime not found'}
          type="error"
          showIcon
        />
        <Link to="/" style={{ marginTop: '16px', display: 'inline-block' }}>
          <Button type="primary">Back to Search</Button>
        </Link>
      </div>
    );
  }

  return (
    <div style={{ padding: '24px', maxWidth: '1200px', margin: '0 auto' }}>
      <Link to="/">
        <Button type="text" icon={<ArrowLeftOutlined />} style={{ marginBottom: '16px' }}>
          Back to Search
        </Button>
      </Link>

      <Row gutter={[24, 24]}>
        <Col xs={24} md={8}>
          <Card>
            <img
              src={anime.images.jpg.large_image_url}
              alt={anime.title}
              style={{ width: '100%', borderRadius: '8px' }}
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.src = 'https://via.placeholder.com/300x400/1890ff/ffffff?text=No+Image';
              }}
            />
          </Card>
        </Col>

        <Col xs={24} md={16}>
          <Card>
            <h1 style={{ marginBottom: '8px' }}>{anime.title}</h1>
            {anime.title_english && anime.title_english !== anime.title && (
              <h3 style={{ color: '#666', marginBottom: '16px' }}>{anime.title_english}</h3>
            )}

            <div style={{ marginBottom: '16px' }}>
              {anime.trailer?.embed_url && (
                <Button
                  type="primary"
                  icon={<PlayCircleOutlined />}
                  href={anime.trailer.url}
                  target="_blank"
                  style={{ marginRight: '8px' }}
                >
                  Watch Trailer
                </Button>
              )}
              <Tag color="blue">⭐ {anime.score || 'N/A'}</Tag>
              <Tag color="green">{anime.type}</Tag>
              <Tag color="orange">{anime.status}</Tag>
            </div>

            <Divider />

            <Row gutter={[16, 16]} style={{ marginBottom: '16px' }}>
              <Col span={12}>
                <strong>Episodes:</strong> {anime.episodes || '?'}
              </Col>
              <Col span={12}>
                <strong>Duration:</strong> {anime.duration}
              </Col>
              <Col span={12}>
                <strong>Rating:</strong> {anime.rating}
              </Col>
              <Col span={12}>
                <strong>Season:</strong> {anime.season} {anime.year}
              </Col>
              <Col span={12}>
                <strong>Score:</strong> {anime.score} ({anime.scored_by?.toLocaleString()} users)
              </Col>
              <Col span={12}>
                <strong>Rank:</strong> #{anime.rank || 'N/A'}
              </Col>
              <Col span={12}>
                <strong>Popularity:</strong> #{anime.popularity}
              </Col>
              <Col span={12}>
                <strong>Members:</strong> {anime.members?.toLocaleString()}
              </Col>
            </Row>

            <div style={{ marginBottom: '16px' }}>
              <strong>Genres:</strong>{' '}
              {anime.genres.map(genre => (
                <Tag key={genre.mal_id} color="purple" style={{ margin: '4px' }}>
                  {genre.name}
                </Tag>
              ))}
            </div>

            {anime.studios.length > 0 && (
              <div style={{ marginBottom: '16px' }}>
                <strong>Studios:</strong>{' '}
                {anime.studios.map(studio => (
                  <Tag key={studio.mal_id} style={{ margin: '4px' }}>
                    {studio.name}
                  </Tag>
                ))}
              </div>
            )}

            <Divider />

            <div>
              <h3>Synopsis</h3>
              <p style={{ lineHeight: '1.6' }}>
                {anime.synopsis || 'No synopsis available.'}
              </p>
            </div>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default DetailPage;