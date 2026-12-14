"use client";

import styled from "styled-components";

export const LandingRoot = styled.div`
  min-height: 100vh;
  background-color: #04081a;
  color: #f8fafc;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
`;

export const TopAnnouncementBar = styled.div`
  background: linear-gradient(90deg, #5b46e8 0%, #f59e0b 55%, #fbbf24 100%);
  color: #04081a;
  padding: 10px 16px;
  text-align: center;
  font-size: 13px;
  font-weight: 800;
  letter-spacing: 0.01em;
`;

export const PageContainer = styled.div`
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;

  @media (min-width: 768px) {
    padding: 0 32px;
  }
`;

export const Navbar = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 14px 0;
  position: sticky;
  top: 0;
  z-index: 30;
  background-color: rgba(4, 8, 26, 0.92);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid rgba(251, 191, 36, 0.16);
`;

export const BrandLogoLink = styled.a`
  display: inline-flex;
  align-items: center;
  text-decoration: none;
  flex-shrink: 0;
`;

export const BrandLogoImg = styled.img`
  height: 44px;
  width: auto;
  display: block;
  object-fit: contain;

  @media (min-width: 768px) {
    height: 52px;
  }
`;

export const NavMenu = styled.nav`
  display: none;
  align-items: center;
  gap: 24px;

  @media (min-width: 960px) {
    display: flex;
  }
`;

export const NavItemLink = styled.a`
  color: #cbd5e1;
  text-decoration: none;
  font-size: 14px;
  font-weight: 600;
  transition: color 0.18s ease;

  &:hover {
    color: #fbbf24;
  }
`;

export const NavActions = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`;

export const PrimaryCtaButton = styled.a<{
  $size?: "sm" | "lg";
  $fullWidth?: boolean;
}>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  gap: 8px;
  min-height: ${(props) => (props.$size === "lg" ? "52px" : "42px")};
  padding: ${(props) => (props.$size === "lg" ? "0 28px" : "0 18px")};
  width: ${(props) => (props.$fullWidth ? "100%" : "auto")};
  border-radius: 10px;
  background: linear-gradient(135deg, #f59e0b 0%, #fbbf24 100%);
  color: #04081a;
  font-size: ${(props) => (props.$size === "lg" ? "16px" : "14px")};
  font-weight: 800;
  text-decoration: none;
  border: none;
  cursor: pointer;
  box-shadow: 0 10px 26px -5px rgba(245, 158, 11, 0.45);
  transition: transform 0.15s ease, box-shadow 0.15s ease, filter 0.15s ease;

  &:hover {
    transform: translateY(-1px);
    filter: brightness(1.06);
    box-shadow: 0 14px 32px -6px rgba(251, 191, 36, 0.55);
  }
`;

export const SecondaryCtaButton = styled.a<{
  $size?: "sm" | "lg";
  $fullWidth?: boolean;
}>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  gap: 8px;
  min-height: ${(props) => (props.$size === "lg" ? "52px" : "42px")};
  padding: ${(props) => (props.$size === "lg" ? "0 24px" : "0 16px")};
  width: ${(props) => (props.$fullWidth ? "100%" : "auto")};
  border-radius: 10px;
  background-color: rgba(14, 21, 56, 0.88);
  color: #f8fafc;
  font-size: ${(props) => (props.$size === "lg" ? "15px" : "14px")};
  font-weight: 700;
  text-decoration: none;
  border: 1px solid rgba(129, 140, 248, 0.35);
  cursor: pointer;
  transition: background-color 0.15s ease, border-color 0.15s ease;

  &:hover {
    background-color: rgba(30, 41, 89, 0.95);
    border-color: rgba(251, 191, 36, 0.55);
  }
`;

export const SectionBlock = styled.section`
  padding: 72px 0;
  border-top: 1px solid rgba(129, 140, 248, 0.14);

  @media (min-width: 768px) {
    padding: 92px 0;
  }
`;

export const SectionHeadingGroup = styled.div`
  max-width: 760px;
  margin: 0 auto 48px;
  text-align: center;
`;

export const SectionEyebrow = styled.span`
  display: inline-block;
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #fbbf24;
  margin-bottom: 12px;
`;

export const SectionTitle = styled.h2`
  margin: 0 0 14px;
  font-size: 30px;
  line-height: 1.18;
  font-weight: 800;
  letter-spacing: -0.025em;
  color: #ffffff;

  @media (min-width: 768px) {
    font-size: 40px;
  }
`;

export const SectionSubtitle = styled.p`
  margin: 0;
  font-size: 16px;
  line-height: 1.6;
  color: #cbd5e1;

  @media (min-width: 768px) {
    font-size: 18px;
  }
`;
