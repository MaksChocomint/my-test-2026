import { createGlobalStyle } from "styled-components";
import { UI_COLORS } from "@/shared/styles";

export const GlobalStyle = createGlobalStyle`
  * {
    box-sizing: border-box;
  }

  html,
  body,
  #root {
    width: 100%;
    min-height: 100vh;
  }

  body {
    margin: 0;
    font-family: Inter, Helvetica, sans-serif;
    background: #f5f5f5;
    color: #262626;
  }

  .ant-btn-primary {
    background: ${UI_COLORS.primary};
    border-color: ${UI_COLORS.primary};
  }

  .ant-btn-primary:hover,
  .ant-btn-primary:focus {
    background: ${UI_COLORS.primaryHover} !important;
    border-color: ${UI_COLORS.primaryHover} !important;
  }

  .ant-btn-primary:active {
    background: ${UI_COLORS.primaryActive} !important;
    border-color: ${UI_COLORS.primaryActive} !important;
  }

  .ant-input,
  .ant-input-affix-wrapper {
    border-radius: 4px;
    box-shadow: none;
    height: 32px;
    font-size: 14px;
  }

  .ant-input-affix-wrapper {
    display: flex;
    align-items: center;
    padding: 0 11px;
  }

  .ant-input-affix-wrapper > input.ant-input {
    height: auto;
    padding: 0;
  }

  .ant-btn {
    font-size: 14px;
  }

  .ant-modal {
    width: 430px !important;
    max-width: calc(100vw - 32px);
  }

  .ant-modal-mask {
    background: rgba(120, 120, 120, 0.62) !important;
  }

  .ant-modal-content {
    border-radius: 6px !important;
    padding: 0 !important;
  }

  .ant-modal:not(.ant-modal-confirm) .ant-modal-header {
    border-bottom: none;
    background: transparent;
    margin-bottom: 0 !important;
    padding: 26px 24px 10px 24px !important;
  }

  .ant-modal:not(.ant-modal-confirm) .ant-modal-title {
    font-size: 16px;
    line-height: 1.2;
    font-weight: 600;
  }

  .ant-modal:not(.ant-modal-confirm) .ant-modal-body {
    padding: 0 24px 24px 24px !important;
  }

  .ant-modal:not(.ant-modal-confirm) .ant-modal-close {
    top: 16px;
    right: 16px;
    width: 28px;
    height: 28px;
    border-radius: 6px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }

  .ant-modal:not(.ant-modal-confirm) .ant-modal-close:hover {
    background: rgba(0, 0, 0, 0.06);
  }

  .ant-modal:not(.ant-modal-confirm) .ant-modal-close:focus-visible {
    outline: 2px solid rgba(32, 88, 144, 0.35);
    outline-offset: 1px;
  }

  .ant-modal:not(.ant-modal-confirm) .ant-modal-close-x {
    width: 16px;
    height: 16px;
    line-height: 16px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }

  .ant-modal-confirm .ant-modal-content {
    padding: 20px 24px !important;
  }

  .ant-modal-confirm .ant-modal-body {
    padding: 0 !important;
  }

  .ant-modal-confirm .ant-modal-confirm-title {
    font-size: 16px;
    line-height: 1.25;
    font-weight: 600;
  }

  .ant-modal-confirm .ant-modal-confirm-content {
    margin-top: 8px !important;
    margin-inline-start: 0 !important;
  }

  .ant-modal-confirm .ant-modal-confirm-btns {
    margin-top: 16px !important;
  }
`;
