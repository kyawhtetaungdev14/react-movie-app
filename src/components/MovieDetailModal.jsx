import React from 'react'
import Spinner from './Spinner'

const MovieDetailModal = ({ movie, isOpen, onClose, isLoading = false }) => {
  if (!isOpen) return null;

  if (!movie && !isLoading) return null;

  const {
    title,
    vote_average,
    poster_path,
    backdrop_path,
    release_date,
    original_language,
    overview,
    genres = [],
    runtime,
    production_companies = [],
    budget,
    revenue,
    tagline
  } = movie || {};

  const backdropUrl = backdrop_path 
    ? `https://image.tmdb.org/t/p/w1280${backdrop_path}`
    : null;
  
  const posterUrl = poster_path
    ? `https://image.tmdb.org/t/p/w500${poster_path}`
    : 'no-movie.png';

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close modal">
          ×
        </button>
        
        {backdropUrl && movie && (
          <div className="modal-backdrop">
            <img src={backdropUrl} alt={title || 'Movie backdrop'} />
            <div className="modal-backdrop-overlay"></div>
          </div>
        )}

        <div className="modal-body">
          {isLoading ? (
            <div className="modal-loading">
              <Spinner />
            </div>
          ) : movie ? (
            <>
              <div className="modal-poster">
                <img src={posterUrl} alt={title} />
              </div>

              <div className="modal-info">
              
              <h2>{title}</h2>
            
              {tagline && (
                <p className="modal-tagline">{tagline}</p>
              )}

              <div className="modal-meta">
                <div className="rating">
                  <img src="star.png" alt="Star Icon" />
                  <p>{vote_average ? vote_average.toFixed(1) : 'N/A'}</p>
                </div>

                <span>•</span>

                <p className='lang'>{original_language?.toUpperCase() || 'N/A'}</p>

                <span>•</span>

                <p className="year">
                  {release_date ? release_date.split('-')[0] : 'N/A'}
                </p>

                {runtime && (
                  <>
                    <span>•</span>
                    <p className="runtime">{runtime} min</p>
                  </>
                )}
              </div>

              {genres.length > 0 && (
                <div className="modal-genres">
                  {genres.map((genre) => (
                    <span key={genre.id} className="genre-tag">
                      {genre.name}
                    </span>
                  ))}
                </div>
              )}

              {overview && (
                <div className="modal-overview">
                  <h3>Overview</h3>
                  <p>{overview}</p>
                </div>
              )}

              {(production_companies.length > 0 || budget || revenue) && (
                <div className="modal-details">
                  {production_companies.length > 0 && (
                    <div className="detail-section">
                      <h4>Production Companies</h4>
                      <div className="production-companies">
                        {production_companies.slice(0, 3).map((company) => (
                          <span key={company.id} className="company-name">
                            {company.name}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {(budget || revenue) && (
                    <div className="detail-section">
                      <h4>Box Office</h4>
                      <div className="box-office">
                        {budget > 0 && (
                          <p><strong>Budget:</strong> ${budget.toLocaleString()}</p>
                        )}
                        {revenue > 0 && (
                          <p><strong>Revenue:</strong> ${revenue.toLocaleString()}</p>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </>
          ) : null}
        </div>
      </div>
    </div>
  )
}

export default MovieDetailModal

