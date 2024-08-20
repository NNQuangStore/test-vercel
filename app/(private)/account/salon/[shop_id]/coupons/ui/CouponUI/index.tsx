'use client'
import { QRCode, Row } from 'antd';
import moment from 'moment';
import { useCallback, useMemo } from 'react';
import CouponContainer from './CouponContainer';
import Money from './Money';
import Percent from './Percent';
import { Archivo_Black } from 'next/font/google';
import styled from 'styled-components';

const archivo = Archivo_Black({
  weight: '400',
  subsets: ['latin']
});
const DATE_FORMAT = 'MM-DD-YYYY';
export type IICouponUI = {
  discountValue: number;
  description: string;
  couponCode: string;
  endDate: string;
  discountType: number;
  couponName: string;
};

type Props = {
  data: IICouponUI,
  isLarge?: boolean;
  active?: boolean;
};
const CouponUI = ({ data, active }: Props) => {
  const isLarge = useMemo(() => {
    if (data.discountValue > 9) return true;
    return false;
  }, [data]);

  const BottomContent = useCallback(() => {
    return (
      <BottomContentStyled isLarge={isLarge}>
        <Row align={'middle'} justify={'space-between'}>
          <div className='list-description'>
            <ul>
              {
                data.description?.split('+')?.filter(o => o)?.map((text, i) => (
                  <li key={i} >{text?.trim()}</li>
                ))
              }
            </ul>
          </div>
          <QRCode color='black' bordered={false} size={50} value={data?.couponCode} />
        </Row>
        <Row className='expire-group' align={'middle'} justify={'space-between'}>
          <p className='expire_date'>Expires Until:  <b>{data.endDate ? moment(data.endDate).format(DATE_FORMAT) : '--'}</b></p>
          <div className='couponCode'>{data.couponCode}</div>
        </Row>
      </BottomContentStyled>
    );
  }, [data]);
  
  if (data.discountType === 0) {
    return (
      <CouponContainer active={active}>
        <CouponContainerWrapStyled isLarge={isLarge}>
          <CouponUIStyled className={archivo.className}>
            <Percent data={data} isLarge={isLarge} />
          </CouponUIStyled>
          <BottomContent />
        </CouponContainerWrapStyled>
      </CouponContainer>
    );
  }

  return (
    <CouponContainer active={active}>
      <CouponContainerWrapStyled isLarge={isLarge}>
        <CouponUIStyled className={archivo.className}>
          <Money data={data} isLarge={isLarge} />
        </CouponUIStyled>
        <BottomContent />
      </CouponContainerWrapStyled>
    </CouponContainer>
  );
};

export default CouponUI;

const CouponContainerWrapStyled = styled.div<{ isLarge?: boolean }>`
padding: 1rem;
${({ isLarge }) => isLarge && `
    padding-top: 0rem;
  `}
`;

const CouponUIStyled = styled.div<{ isLarge?: boolean }>`
.row {
  display: flex;
}
font-family: Archivo Black;
`;

const BottomContentStyled = styled.div<{ isLarge?: boolean }>`
  .expire_date {
    color: black;
    font-size: 12px;
    font-style: normal;
    line-height: normal;
    font-weight: bold;
    font-weight: 900;
    font-family: 'Roboto', sans-serif;
    b {
      color: black;
      font-size: 14px;
      font-style: normal;
      line-height: normal;
      font-weight: 900;
      font-family: 'Roboto', sans-serif;
      
    }
  }
  .title {
    color: black;
    font-size: 1.25rem;
    font-style: normal;
    font-weight: 600;
    line-height: normal;
  }
  .list-description {
    flex:1;
    padding-right:10px;
  }
  ul {
    margin:0;
    margin-bottom: 8px;
    li, p {
      text-align: left;
      color: black;
      font-size: 14px;
      font-style: normal;
      line-height: 15px;
      font-weight: 900;
      font-family: 'Roboto', sans-serif;
      b {
        font-weight: 700;
      }
    } 
  }
  .expire-group {
  }
  .couponCode {
    color: black;
    text-align: center;
    font-size: 12px;
    font-style: normal;
    line-height: normal;
    font-weight: 900;
    font-family: 'Roboto', sans-serif;
  }

`;