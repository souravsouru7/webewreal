import React, { Children, cloneElement, forwardRef, isValidElement, useEffect, useMemo, useRef } from 'react';
import gsap from 'gsap';
import './CardSwap.css';

export const Card = forwardRef(({ customClass, ...rest }, ref) => (
  <div
    ref={ref}
    {...rest}
    className={`card ${customClass ?? ''} ${rest.className ?? ''}`.trim()} />
));
Card.displayName = 'Card';

const makeSlot = (i, distX, distY, total) => ({
  x: i * distX,
  y: -i * distY,
  z: -i * distX * 1.5,
  zIndex: total - i
});
const placeNow = (el, slot, skew) =>
  gsap.set(el, {
    x: slot.x,
    y: slot.y,
    z: slot.z,
    xPercent: -50,
    yPercent: -50,
    skewY: skew,
    transformOrigin: 'center center',
    zIndex: slot.zIndex,
    force3D: true
  });

const CardSwap = ({
  width = 500,
  height = 400,
  cardDistance = 60,
  verticalDistance = 70,
  delay = 5000,
  pauseOnHover = false,
  onCardClick,
  skewAmount = 6,
  easing = 'elastic',
  children
}) => {
  const config =
    easing === 'elastic'
      ? {
          ease: 'elastic.out(0.6,0.9)',
          durDrop: 2,
          durMove: 2,
          durReturn: 2,
          promoteOverlap: 0.9,
          returnDelay: 0.05
        }
      : {
          ease: 'power1.inOut',
          durDrop: 0.8,
          durMove: 0.8,
          durReturn: 0.8,
          promoteOverlap: 0.45,
          returnDelay: 0.2
        };

  const childArr = useMemo(() => Children.toArray(children), [children]);
  const refs = useMemo(
    () => childArr.map(() => React.createRef()),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [childArr.length]
  );

  const order = useRef(Array.from({ length: childArr.length }, (_, i) => i));

  const tlRef = useRef(null);
  const intervalRef = useRef();
  const container = useRef(null);

  // Responsive values based on screen size
  const responsiveConfig = useRef({
    width,
    height,
    cardDistance,
    verticalDistance
  });

  useEffect(() => {
    const updateResponsiveConfig = () => {
      const screenWidth = window.innerWidth;
      
      if (screenWidth <= 480) {
        // Mobile phones
        responsiveConfig.current = {
          width: Math.min(width * 0.6, screenWidth - 40),
          height: height * 0.6,
          cardDistance: cardDistance * 0.4,
          verticalDistance: verticalDistance * 0.4
        };
      } else if (screenWidth <= 768) {
        // Tablets
        responsiveConfig.current = {
          width: Math.min(width * 0.75, screenWidth - 60),
          height: height * 0.75,
          cardDistance: cardDistance * 0.6,
          verticalDistance: verticalDistance * 0.6
        };
      } else {
        // Desktop
        responsiveConfig.current = {
          width,
          height,
          cardDistance,
          verticalDistance
        };
      }
    };

    updateResponsiveConfig();
    window.addEventListener('resize', updateResponsiveConfig);

    return () => window.removeEventListener('resize', updateResponsiveConfig);
  }, [width, height, cardDistance, verticalDistance]);

  useEffect(() => {
    const total = refs.length;
    const { cardDistance: cd, verticalDistance: vd } = responsiveConfig.current;
    refs.forEach(
      (r, i) => placeNow(r.current, makeSlot(i, cd, vd, total), skewAmount)
    );

    const swap = () => {
      if (order.current.length < 2) return;

      const [front, ...rest] = order.current;
      const elFront = refs[front].current;
      const tl = gsap.timeline();
      tlRef.current = tl;

      tl.to(elFront, {
        y: '+=500',
        duration: config.durDrop,
        ease: config.ease
      });

      tl.addLabel('promote', `-=${config.durDrop * config.promoteOverlap}`);
      rest.forEach((idx, i) => {
        const el = refs[idx].current;
        const slot = makeSlot(i, cd, vd, refs.length);
        tl.set(el, { zIndex: slot.zIndex }, 'promote');
        tl.to(el, {
          x: slot.x,
          y: slot.y,
          z: slot.z,
          duration: config.durMove,
          ease: config.ease
        }, `promote+=${i * 0.15}`);
      });

      const backSlot = makeSlot(refs.length - 1, cd, vd, refs.length);
      tl.addLabel('return', `promote+=${config.durMove * config.returnDelay}`);
      tl.call(() => {
        gsap.set(elFront, { zIndex: backSlot.zIndex });
      }, undefined, 'return');
      tl.to(elFront, {
        x: backSlot.x,
        y: backSlot.y,
        z: backSlot.z,
        duration: config.durReturn,
        ease: config.ease
      }, 'return');

      tl.call(() => {
        order.current = [...rest, front];
      });
    };

    swap();
    intervalRef.current = window.setInterval(swap, delay);

    if (pauseOnHover) {
      const node = container.current;
      const pause = () => {
        tlRef.current?.pause();
        clearInterval(intervalRef.current);
      };
      const resume = () => {
        tlRef.current?.play();
        intervalRef.current = window.setInterval(swap, delay);
      };
      node.addEventListener('mouseenter', pause);
      node.addEventListener('mouseleave', resume);
      return () => {
        node.removeEventListener('mouseenter', pause);
        node.removeEventListener('mouseleave', resume);
        clearInterval(intervalRef.current);
      };
    }
    return () => clearInterval(intervalRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cardDistance, verticalDistance, delay, pauseOnHover, skewAmount, easing]);

  const rendered = childArr.map((child, i) => {
    const { width: w, height: h } = responsiveConfig.current;
    return isValidElement(child)
      ? cloneElement(child, {
          key: i,
          ref: refs[i],
          style: { width: w, height: h, ...(child.props.style ?? {}) },
          onClick: e => {
            child.props.onClick?.(e);
            onCardClick?.(i);
          }
        })
      : child;
  });

  return (
    <div ref={container} className="card-swap-container" style={{ width: responsiveConfig.current.width, height: responsiveConfig.current.height }}>
      {rendered}
    </div>
  );
};

export default CardSwap;
