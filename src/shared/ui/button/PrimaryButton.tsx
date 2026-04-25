import { Button } from "antd";
import styled, { css } from "styled-components";

const primaryButtonBaseStyles = css`
  height: 32px;
  padding-inline: 16px;
  font-size: 14px;
`;

export const PrimaryButton = styled(Button)`
  ${primaryButtonBaseStyles};
`;

export const PrimaryActionButton = styled(PrimaryButton)`
  min-width: 86px;
`;
