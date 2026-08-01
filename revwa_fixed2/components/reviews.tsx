'use client'

import Image from 'next/image'
import { CheckCircle2, ImagePlus, Star } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { cn } from '@/lib/utils'

type ReviewPhoto = {
  src: string
  alt: string
}

type Review = {
  id: string
  author: string
  date: string
  color: string
  rating: number
  body: string
  photos?: ReviewPhoto[]
}

const customerReviews: Review[] = [
  {
    id: 'd-e',
    author: 'd***e',
    date: '03 Jan 2026',
    color: 'A1',
    rating: 5,
    body: 'Magnificent, received very quickly and it is really very beautiful and of very good quality. It was a gift and the person really liked it.',
  },
  {
    id: 'g-z',
    author: 'g***z',
    date: '03 Oct 2025',
    color: 'C1',
    rating: 5,
    body: 'It arrived quickly and in good condition, the product looks high quality, I like the quality, I recommend it.',
    photos: [
      {
        src: '/customer-photos/customer-shelby-review-hq.png',
        alt: 'Customer photo of an orange Shelby framed model',
      },
    ],
  },
  {
    id: 'a-a',
    author: 'A***a',
    date: '12 Oct 2025',
    color: 'C1',
    rating: 5,
    body: "As always, excellent service. I've already bought the 5th model and recommend it to everyone. The seller is great, delivery is super fast, everything arrives intact and safe. I will definitely buy again and expand my collection.",
    photos: [
      {
        src: '/customer-photos/customer-lamborghini-review-hq.png',
        alt: 'Customer photo of a green Lamborghini framed model',
      },
    ],
  },
]

function StarRating({ rating, className }: { rating: number; className?: string }) {
  return (
    <div className={cn('flex items-center gap-0.5 text-accent', className)} aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, index) => (
        <Star key={index} className="size-4 fill-current" aria-hidden="true" />
      ))}
    </div>
  )
}

function ReviewCard({ review }: { review: Review }) {
  return (
    <article className="flex h-full flex-col border border-border bg-card p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            Color {review.color}
          </p>
          <div className="mt-2 flex items-center gap-2">
            <StarRating rating={review.rating} />
            <span className="text-xs font-medium text-muted-foreground">5-star review</span>
          </div>
        </div>
        <CheckCircle2 className="size-5 shrink-0 text-accent" aria-label="Customer review" />
      </div>

      <p className="mt-5 text-sm leading-relaxed text-foreground/90">{review.body}</p>

      {review.photos && review.photos.length > 0 && (
        <div className="mt-5 grid grid-cols-2 gap-3">
          {review.photos.map((photo) => (
            <div key={photo.src} className="relative aspect-[4/5] overflow-hidden bg-secondary">
              {photo.src.startsWith('blob:') ? (
                <img src={photo.src} alt={photo.alt} className="h-full w-full object-cover" />
              ) : (
                <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 768px) 50vw, 210px" className="object-cover" />
              )}
            </div>
          ))}
        </div>
      )}

      <div className="mt-auto flex items-center justify-between gap-3 border-t border-border pt-4 text-xs text-muted-foreground">
        <span>{review.author}</span>
        <span>{review.date}</span>
      </div>
    </article>
  )
}

export function Reviews() {
  const [rating, setRating] = useState(5)
  const [orderNumber, setOrderNumber] = useState('')
  const [name, setName] = useState('')
  const [reviewText, setReviewText] = useState('')
  const [photos, setPhotos] = useState<ReviewPhoto[]>([])
  const [submittedReview, setSubmittedReview] = useState<Review | null>(null)
  const [message, setMessage] = useState('')

  function handlePhotoChange(files: FileList | null) {
    if (!files) return

    const nextPhotos = Array.from(files)
      .slice(0, 2)
      .filter((file) => file.type.startsWith('image/'))
      .map((file) => ({ src: URL.createObjectURL(file), alt: 'Customer review upload' }))

    setPhotos(nextPhotos)
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (orderNumber.trim().length < 4) {
      setMessage('Enter a valid order number to submit your review.')
      return
    }

    if (reviewText.trim().length < 12) {
      setMessage('Add a little more detail to your review.')
      return
    }

    setSubmittedReview({
      id: `preview-${Date.now()}`,
      author: name.trim() || 'Verified buyer',
      date: 'Just now',
      color: 'Your order',
      rating,
      body: reviewText.trim(),
      photos,
    })
    setMessage('Your review is now visible in this preview.')
    setOrderNumber('')
    setName('')
    setReviewText('')
    setPhotos([])
    setRating(5)
  }

  const visibleReviews = submittedReview ? [submittedReview, ...customerReviews] : customerReviews

  return (
    <section id="reviews" className="border-y border-border bg-secondary/35">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
        <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">Customer reviews</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight md:text-5xl">Loved on the wall.</h2>
            <p className="mt-4 max-w-md leading-relaxed text-muted-foreground">
              Real customer feedback from collectors who have made RevWall part of their space.
            </p>
          </div>
          <div className="flex items-center gap-5 border-t border-border pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <span className="font-display text-5xl font-bold tracking-tight">5.0</span>
            <div>
              <StarRating rating={5} className="[&_svg]:size-5" />
              <p className="mt-2 text-sm text-muted-foreground">Based on 3 customer reviews</p>
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {visibleReviews.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>

        <div className="mt-14 border-t border-border pt-10">
          <div className="grid gap-8 lg:grid-cols-[0.72fr_1.28fr]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">Share your setup</p>
              <h3 className="mt-2 font-display text-2xl font-bold tracking-tight">Leave a review.</h3>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
                Add your order number, rating, and photos of your display. Your submitted review appears in this preview immediately.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="grid gap-5 border border-border bg-card p-5 sm:grid-cols-2 sm:p-6">
              <label className="grid gap-2 text-sm font-medium">
                Order number
                <input
                  required
                  value={orderNumber}
                  onChange={(event) => setOrderNumber(event.target.value)}
                  placeholder="RW-12345"
                  className="h-10 border border-input bg-background px-3 text-sm outline-none transition focus:border-ring focus:ring-2 focus:ring-ring/20"
                />
              </label>
              <label className="grid gap-2 text-sm font-medium">
                Display name
                <input
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="Your first name"
                  className="h-10 border border-input bg-background px-3 text-sm outline-none transition focus:border-ring focus:ring-2 focus:ring-ring/20"
                />
              </label>

              <fieldset className="sm:col-span-2">
                <legend className="text-sm font-medium">Your rating</legend>
                <div className="mt-2 flex gap-1">
                  {Array.from({ length: 5 }, (_, index) => {
                    const value = index + 1
                    return (
                      <button
                        key={value}
                        type="button"
                        aria-label={`Rate ${value} out of 5 stars`}
                        onClick={() => setRating(value)}
                        className={cn('p-0.5 text-muted-foreground transition hover:text-accent', value <= rating && 'text-accent')}
                      >
                        <Star className="size-6 fill-current" />
                      </button>
                    )
                  })}
                </div>
              </fieldset>

              <label className="grid gap-2 text-sm font-medium sm:col-span-2">
                Your review
                <textarea
                  required
                  value={reviewText}
                  onChange={(event) => setReviewText(event.target.value)}
                  placeholder="Tell collectors what you think of your RevWall display."
                  className="min-h-28 resize-y border border-input bg-background p-3 text-sm leading-relaxed outline-none transition focus:border-ring focus:ring-2 focus:ring-ring/20"
                />
              </label>

              <div className="sm:col-span-2">
                <label className="inline-flex h-10 cursor-pointer items-center gap-2 border border-border bg-background px-3 text-sm font-medium transition hover:bg-secondary">
                  <ImagePlus className="size-4 text-accent" />
                  Add up to 2 photos
                  <input type="file" accept="image/*" multiple className="sr-only" onChange={(event) => handlePhotoChange(event.target.files)} />
                </label>
                {photos.length > 0 && (
                  <div className="mt-3 flex gap-3">
                    {photos.map((photo) => (
                      <img key={photo.src} src={photo.src} alt="Review upload preview" className="size-16 object-cover" />
                    ))}
                  </div>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
                <button type="submit" className="inline-flex h-10 items-center justify-center bg-primary px-4 text-sm font-medium text-primary-foreground transition hover:bg-primary/90">
                  Submit review
                </button>
                {message && <p className="text-sm text-muted-foreground" role="status">{message}</p>}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
