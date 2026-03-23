import React from 'react';
import BpkText, { TEXT_STYLES } from '@skyscanner/backpack-web/bpk-component-text';
import BpkButton, { BUTTON_TYPES } from '@skyscanner/backpack-web/bpk-component-button';
import BpkPrice, { SIZES as PRICE_SIZES } from '@skyscanner/backpack-web/bpk-component-price';
import BpkRating, { RATING_SIZES, RATING_SCALES } from '@skyscanner/backpack-web/bpk-component-rating';
import BpkSmallTickIcon from '@skyscanner/backpack-web/bpk-component-icon/sm/tick';
import BpkSmallLongArrowRightIcon from '@skyscanner/backpack-web/bpk-component-icon/sm/long-arrow-right';
import {
  spacingBase,
  spacingMd,
  spacingSm,
  borderRadiusMd,
  borderRadiusSm,
  borderRadiusXs,
  textPrimaryDay,
  textSecondaryDay,
  surfaceDefaultDay,
  surfaceLowContrastDay,
  lineDay,
  statusDangerFillDay,
} from '@skyscanner/bpk-foundations-web/tokens/base.es6';

// Image assets from Figma (expire after 7 days — replace with CDN URLs for production)
const HOTEL_IMAGE = 'https://www.figma.com/api/mcp/asset/7e11c457-036b-404a-9798-b226887e6c6b';
const LOVE_HOLIDAYS_LOGO = 'https://www.figma.com/api/mcp/asset/ff6a4376-8eba-47dc-a1dc-1c6eacc7106c';
// Jet2 / EasyJet logos are inside Figma master components and cannot be exported via MCP.
// Replace with real URLs when integrating with production data.
const JET2_LOGO = null;
const EASYJET_LOGO = null;

type FlightDetails = {
  times: string;
  airlineLogo: string;
  departureCode: string;
  arrivalCode: string;
  isDirectionHighlighted?: 'departure' | 'arrival';
};

type HolidayCardProps = {
  hotelName?: string;
  hotelType?: string;
  location?: string;
  rating?: number;
  ratingLabel?: string;
  reviewCount?: string;
  attributes?: string[];
  outboundFlight?: FlightDetails;
  returnFlight?: FlightDetails;
  price?: string;
  previousPrice?: string;
  priceDiscount?: string;
  totalPrice?: string;
  providerName?: string;
  providerLogo?: string;
  hotelImage?: string;
  bannerCheapestText?: string;
  bannerCheapestLogo?: string;
  bannerAlternativeText?: string;
  bannerAlternativeLogo?: string;
  dealsLabel?: string;
};

const DEFAULTS: Required<HolidayCardProps> = {
  hotelName: 'Hotel Aiguaclara',
  hotelType: '4 star hotel',
  location: 'Begur, Costa Brava',
  rating: 4.5,
  ratingLabel: 'Excellent',
  reviewCount: '13,433 reviews',
  attributes: [
    'ATOL protection',
    'Checked baggage 23kg',
    'Flexible payments',
    'Transfers',
  ],
  outboundFlight: {
    times: '15:25 – 20:50',
    airlineLogo: JET2_LOGO,
    departureCode: 'STN',
    arrivalCode: 'BCN',
    isDirectionHighlighted: 'departure',
  },
  returnFlight: {
    times: '19:50 – 22:45',
    airlineLogo: JET2_LOGO,
    departureCode: 'BCN',
    arrivalCode: 'LHR',
    isDirectionHighlighted: 'arrival',
  },
  price: '£729',
  previousPrice: '£819',
  priceDiscount: '• £90 off',
  totalPrice: '£1,458 total',
  providerName: 'Love Holidays',
  providerLogo: LOVE_HOLIDAYS_LOGO,
  hotelImage: HOTEL_IMAGE,
  bannerCheapestText: 'Cheapest • Breakfast included • £587/pp',
  bannerCheapestLogo: EASYJET_LOGO,
  bannerAlternativeText: 'Half board • £684/pp',
  bannerAlternativeLogo: LOVE_HOLIDAYS_LOGO,
  dealsLabel: '8 deals from £587',
};

function AirportCode({
  code,
  highlighted,
}: {
  code: string;
  highlighted?: boolean;
}) {
  return (
    <span
      style={{
        backgroundColor: highlighted ? statusDangerFillDay : 'transparent',
        borderRadius: highlighted ? borderRadiusXs : undefined,
        padding: highlighted ? `0 2px` : undefined,
        color: textSecondaryDay,
        fontSize: '12px',
        lineHeight: '1.333',
        fontFamily: 'Skyscanner Relative, sans-serif',
        whiteSpace: 'nowrap',
      }}
    >
      {code}
    </span>
  );
}

function FlightRow({ flight }: { flight: FlightDetails }) {
  return (
    <div style={{ display: 'flex', gap: spacingMd, alignItems: 'center' }}>
      <img
        src={flight.airlineLogo}
        alt=""
        style={{
          width: '24px',
          height: '24px',
          borderRadius: borderRadiusXs,
          objectFit: 'cover',
          flexShrink: 0,
        }}
      />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
        <BpkText textStyle={TEXT_STYLES['heading-5']} tagName="span">
          {flight.times}
        </BpkText>
        <div style={{ display: 'flex', alignItems: 'center', gap: 0 }}>
          <AirportCode
            code={flight.departureCode}
            highlighted={flight.isDirectionHighlighted === 'departure'}
          />
          <span style={{ color: textSecondaryDay, fontSize: '12px' }}>–</span>
          <AirportCode
            code={flight.arrivalCode}
            highlighted={flight.isDirectionHighlighted === 'arrival'}
          />
          <span style={{ color: textSecondaryDay, fontSize: '12px' }}>, Direct</span>
        </div>
      </div>
    </div>
  );
}

function HolidayCard(props: HolidayCardProps) {
  const {
    hotelName,
    hotelType,
    location,
    rating,
    ratingLabel,
    reviewCount,
    attributes,
    outboundFlight,
    returnFlight,
    price,
    previousPrice,
    priceDiscount,
    totalPrice,
    providerName,
    providerLogo,
    hotelImage,
    bannerCheapestText,
    bannerCheapestLogo,
    bannerAlternativeText,
    bannerAlternativeLogo,
    dealsLabel,
  } = { ...DEFAULTS, ...props };

  return (
    <div
      style={{
        backgroundColor: surfaceDefaultDay,
        borderRadius: borderRadiusMd,
        boxShadow: `0 1px 3px 0 rgba(22, 22, 22, 0.25)`,
        overflow: 'hidden',
        maxWidth: '800px',
        width: '100%',
      }}
    >
      {/* Main 3-column grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '3fr 4fr 3fr',
        }}
      >
        {/* Left column — Hotel image (inset) */}
        <div
          style={{
            paddingTop: spacingMd,
            paddingLeft: spacingMd,
            paddingRight: 0,
            paddingBottom: 0,
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              borderRadius: borderRadiusMd,
              overflow: 'hidden',
              height: '100%',
              minHeight: '240px',
            }}
          >
            <img
              src={hotelImage}
              alt={hotelName}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block',
              }}
            />
          </div>
        </div>

        {/* Middle column — Hotel details */}
        <div
          style={{
            padding: spacingBase,
            display: 'flex',
            flexDirection: 'column',
            gap: spacingBase,
          }}
        >
          {/* Header: name, type/location, rating */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: spacingMd }}>
            <BpkText textStyle={TEXT_STYLES['heading-3']} tagName="h2">
              {hotelName}
            </BpkText>
            <BpkText textStyle={TEXT_STYLES.footnote} tagName="p">
              <strong>{hotelType}</strong>
              {` • ${location}`}
            </BpkText>
            <BpkRating
              ariaLabel={`${rating} out of 5 ${ratingLabel}`}
              value={rating}
              title={ratingLabel}
              subtitle={reviewCount}
              ratingScale={RATING_SCALES.zeroToFive}
              showScale
              size={RATING_SIZES.base}
            />
          </div>

          {/* Attributes */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: spacingSm }}>
            {attributes.map((attr) => (
              <div
                key={attr}
                style={{ display: 'flex', alignItems: 'center', gap: spacingMd }}
              >
                <BpkSmallTickIcon style={{ color: textPrimaryDay, flexShrink: 0 }} />
                <BpkText textStyle={TEXT_STYLES.footnote} tagName="span">
                  {attr}
                </BpkText>
              </div>
            ))}
          </div>

          {/* Flight details */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: spacingMd,
              paddingTop: spacingMd,
              paddingBottom: spacingMd,
            }}
          >
            <FlightRow flight={outboundFlight} />
            <FlightRow flight={returnFlight} />
          </div>
        </div>

        {/* Right column — Price & CTA */}
        <div
          style={{
            borderLeft: `1px solid ${lineDay}`,
            padding: spacingBase,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-end',
            gap: spacingBase,
          }}
        >
          {/* Price section */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: spacingSm }}>
            <BpkPrice
              price={price}
              previousPrice={previousPrice}
              leadingText={priceDiscount}
              trailingText="per person"
              size={PRICE_SIZES.large}
            />
            <BpkText textStyle={TEXT_STYLES.footnote} tagName="p">
              {totalPrice}
            </BpkText>
          </div>

          {/* Provider & CTA */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: spacingMd }}>
            {/* Provider logo + name */}
            <div style={{ display: 'flex', alignItems: 'center', gap: spacingMd }}>
              <img
                src={providerLogo}
                alt={providerName}
                style={{
                  width: '24px',
                  height: '24px',
                  borderRadius: borderRadiusXs,
                  objectFit: 'cover',
                  flexShrink: 0,
                }}
              />
              <BpkText textStyle={TEXT_STYLES.footnote} tagName="span">
                {providerName}
              </BpkText>
            </div>
            {/* CTA button */}
            <div>
              <BpkButton type={BUTTON_TYPES.primary}>Go to site</BpkButton>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom banner */}
      <div
        style={{
          backgroundColor: surfaceLowContrastDay,
          borderRadius: `0 0 ${borderRadiusSm} ${borderRadiusSm}`,
          padding: `${spacingMd} ${spacingBase}`,
          display: 'flex',
          alignItems: 'center',
          gap: spacingMd,
          minHeight: '52px',
        }}
      >
        {/* Cheapest option */}
        <img
          src={bannerCheapestLogo}
          alt=""
          style={{
            width: '24px',
            height: '24px',
            borderRadius: borderRadiusXs,
            flexShrink: 0,
          }}
        />
        <BpkText textStyle={TEXT_STYLES.footnote} tagName="span">
          {bannerCheapestText}
        </BpkText>

        {/* Alternative option */}
        <img
          src={bannerAlternativeLogo}
          alt=""
          style={{
            width: '24px',
            height: '24px',
            borderRadius: borderRadiusXs,
            flexShrink: 0,
          }}
        />
        <BpkText textStyle={TEXT_STYLES.footnote} tagName="span">
          {bannerAlternativeText}
        </BpkText>

        {/* Deals CTA — pushed to the right */}
        <div style={{ marginLeft: 'auto' }}>
          <BpkButton type={BUTTON_TYPES.link}>
            {dealsLabel}
            <BpkSmallLongArrowRightIcon style={{ marginLeft: spacingSm }} />
          </BpkButton>
        </div>
      </div>
    </div>
  );
}

export default HolidayCard;
