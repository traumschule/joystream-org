import React from 'react';

import { ReactComponent as Arrow } from '../../../assets/svg/arrow-down-small.svg';

import MEXC from '../../../assets/images/token/mexc-logo.webp';
import Bitmart from '../../../assets/images/token/bitmart-logo.webp';
import GateIO from '../../../assets/images/token/gateio.webp';
import XT from '../../../assets/images/token/xt-logo.webp';
import Biconomy from '../../../assets/images/token/biconomy-logo.webp';
import ChangeNow from '../../../assets/images/token/changenow.webp';
import StealthEX from '../../../assets/images/token/stealthex.webp';
import SimpleSwap from '../../../assets/images/token/simpleswap.webp';
import CoinEx from '../../../assets/images/token/coinex.webp';
import CoinStore from '../../../assets/images/token/coinstore.webp';
import Uniswap from '../../../assets/images/token/uniswap.webp';

import './style.scss';

const ExchangeSection = ({ exchangeIcon, exchangeName, exchangeDescription, exchangeLink, t }) => {
  return (
    <a href={exchangeLink} target="_blank" rel="noopener noreferrer">
      <div className="TokenPage__exchanges__item">
        <div className="TokenPage__exchanges__item__image-wrapper">
          <img src={exchangeIcon} className="TokenPage__exchanges__item__image" alt="" />
        </div>
        <p className="TokenPage__exchanges__item__name">{exchangeName}</p>
        <p className="TokenPage__exchanges__item__description">{exchangeDescription}</p>
        <div className="ArrowLink TokenPage__exchanges__item__link">
          {t('token.exchanges.visit')}
          <Arrow className="ArrowLink__arrow" />
        </div>
      </div>
    </a>
  );
};

const Exchanges = ({ t }) => {
  return (
    <section className="TokenPage__exchanges-wrapper" id="exchanges">
      <div className="TokenPage__exchanges">
        <header className="TokenPage__exchanges__header">
          <span className="TokenPage__exchanges__header__section-title">{t('token.exchanges.sectionTitle')}</span>
          <h2 className="TokenPage__exchanges__header__title">{t('token.exchanges.title')}</h2>
          <p className="TokenPage__exchanges__header__subtitle">{t('token.exchanges.subtitle')}</p>
        </header>

        <div className="TokenPage__exchanges__items">
          <ExchangeSection
            exchangeIcon={GateIO}
            exchangeName={t('token.exchanges.gateio.name')}
            exchangeDescription={t('token.exchanges.gateio.description')}
            exchangeLink="https://www.gate.io/trade/JOYSTREAM_USDT"
            t={t}
          />        
          <ExchangeSection
            exchangeIcon={Uniswap}
            exchangeName={t('token.exchanges.uniswap.name')}
            exchangeDescription={t('token.exchanges.uniswap.description')}
            exchangeLink="https://app.uniswap.org/swap?chain=base&inputCurrency=0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913&outputCurrency=0x8761155c814c807cD3CcD15B256D69D3C10f198C"
            t={t}
          />
        </div>
      </div>
    </section>
  );
};

export default Exchanges;
