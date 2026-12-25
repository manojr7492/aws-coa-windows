# DryRunRulesRequestContent


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**rule_id** | **str** | Optional single Rule to dry-run. When omitted, all PENDING_REVIEW Rules in the namespace are validated (batch). | [optional] 
**sample_limit** | **float** | Optional cap on the data sample size (rows/instances) to validate against. Defaults to the server&#39;s query-time sample cap so the preview matches production validation behavior. | [optional] 
**client_token** | **str** | Optional idempotency token for safe retries. | [optional] 

## Example

```python
from coa_control_plane_server.models.dry_run_rules_request_content import DryRunRulesRequestContent

# TODO update the JSON string below
json = "{}"
# create an instance of DryRunRulesRequestContent from a JSON string
dry_run_rules_request_content_instance = DryRunRulesRequestContent.from_json(json)
# print the JSON string representation of the object
print(DryRunRulesRequestContent.to_json())

# convert the object into a dict
dry_run_rules_request_content_dict = dry_run_rules_request_content_instance.to_dict()
# create an instance of DryRunRulesRequestContent from a dict
dry_run_rules_request_content_from_dict = DryRunRulesRequestContent.from_dict(dry_run_rules_request_content_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


