# GetRuleImportJobResponseContent


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**job_id** | **str** | Handle of the import job. | 
**status** | **str** | Job status: IN_PROGRESS | COMPLETED | FAILED. Aligned with the Metrics import job status vocabulary so the async UX matches. | 
**error** | **str** | Error message if status is FAILED. | [optional] 
**errors** | **List[str]** | Structured error list if status is FAILED (parity with the Metrics import job; the UI renders the first few). | [optional] 
**imported_count** | **float** | Number of Rules generated as PENDING_REVIEW (once completed). | [optional] 
**processed** | **float** | Rules processed so far (metric-aligned progress counter). Import is a single opaque extraction pass today, so this jumps to the extracted count on completion; forward-compatible with chunked progress. | [optional] 
**total** | **float** | Total rules to process (metric-aligned progress counter). Pairs with &#x60;processed&#x60; for a \&quot;{processed}/{total}\&quot; progress readout. | [optional] 
**skipped_unchanged** | **float** | Count of incoming rules skipped because an identical rule already existed (no change). Surfaced so an import that imported fewer than submitted explains why. Present once completed. | [optional] 
**changed** | **float** | Count of incoming rules that differed from an existing rule and were added as new PENDING_REVIEW entries rather than silently overwriting. Present once completed. | [optional] 
**warnings** | **List[str]** | Non-fatal advisories raised during import (e.g. rows skipped, nothing extracted from a document). Present once completed. | [optional] 

## Example

```python
from coa_control_plane_server.models.get_rule_import_job_response_content import GetRuleImportJobResponseContent

# TODO update the JSON string below
json = "{}"
# create an instance of GetRuleImportJobResponseContent from a JSON string
get_rule_import_job_response_content_instance = GetRuleImportJobResponseContent.from_json(json)
# print the JSON string representation of the object
print(GetRuleImportJobResponseContent.to_json())

# convert the object into a dict
get_rule_import_job_response_content_dict = get_rule_import_job_response_content_instance.to_dict()
# create an instance of GetRuleImportJobResponseContent from a dict
get_rule_import_job_response_content_from_dict = GetRuleImportJobResponseContent.from_dict(get_rule_import_job_response_content_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


